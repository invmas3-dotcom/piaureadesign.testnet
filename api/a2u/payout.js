
const PiNetworkModule = require("pi-backend");
const PiNetwork = PiNetworkModule.default || PiNetworkModule;
const { neon } = require("@neondatabase/serverless");
const crypto = require("crypto");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      error: "Method not allowed"
    });
  }

  let sql;
  let recordId;
  let paymentId;

  try {
    // 1. Verify the authenticated Pi user
    const authHeader = req.headers.authorization || "";
    const accessToken = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : "";

    if (!accessToken) {
      return res.status(401).json({
        success: false,
        error: "Missing Pi access token"
      });
    }

    const piResponse = await fetch(
      "https://api.minepi.com/v2/me",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      }
    );

    if (!piResponse.ok) {
      return res.status(401).json({
        success: false,
        error: "Pi authentication failed"
      });
    }

    const user = await piResponse.json();
    const recipientUid = user.uid;

    if (!recipientUid) {
      return res.status(401).json({
        success: false,
        error: "Verified Pi UID not found"
      });
    }

    // 2. Check server configuration
    if (
      !process.env.PI_API_KEY ||
      !process.env.PI_WALLET_PRIVATE_SEED ||
      !process.env.DATABASE_URL
    ) {
      throw new Error("Server configuration missing");
    }

    sql = neon(process.env.DATABASE_URL);

    // 3. Enforce the five-payment limit
    const counts = await sql`
      SELECT COUNT(*)::int AS total
      FROM a2u_transactions
      WHERE status IN (
        'completed',
        'pending',
        'submitted',
        'needs_recovery'
      )
    `;

    if (counts[0].total >= 5) {
      return res.status(409).json({
        success: false,
        error: "The five-payment Testnet limit has been reached"
      });
    }

    // 4. Create a unique transaction record
    const idempotencyKey = crypto.randomUUID().replace(/-/g, "");
    const amount = 0.1;
    const memo = "PI Aurea Design Testnet reward";

    const inserted = await sql`
      INSERT INTO a2u_transactions
      (
        recipient_uid,
        amount,
        memo,
        status,
        idempotency_key
      )
      VALUES (
        ${recipientUid},
        ${amount},
        ${memo},
        'pending',
        ${idempotencyKey}
      )
      RETURNING id
    `;

    recordId = inserted[0].id;

    // 5. Initialize the Testnet app wallet
    const pi = new PiNetwork(
      process.env.PI_API_KEY,
      process.env.PI_WALLET_PRIVATE_SEED
    );

    // 6. Create the App-to-User payment
    paymentId = await pi.createPayment({
      amount,
      memo,
      metadata: {
        idempotency_key: idempotencyKey,
        database_id: String(recordId)
      },
      uid: recipientUid
    });

    await sql`
      UPDATE a2u_transactions
      SET payment_id = ${paymentId},
          updated_at = NOW()
      WHERE id = ${recordId}
    `;

    // 7. Submit the payment to the Pi blockchain
    const txid = await pi.submitPayment(paymentId);

    await sql`
      UPDATE a2u_transactions
      SET transaction_id = ${txid},
          status = 'submitted',
          updated_at = NOW()
      WHERE id = ${recordId}
    `;

    // 8. Complete the payment
    const completed = await pi.completePayment(
      paymentId,
      txid
    );

    // 9. Verify the completed payment
    if (
      !completed ||
      completed.identifier !== paymentId ||
      completed.user_uid !== recipientUid ||
      Number(completed.amount) !== amount ||
      completed.memo !== memo ||
      completed.direction !== "app_to_user" ||
      completed.network !== "Pi Testnet" ||
      completed.status?.developer_completed !== true ||
      completed.status?.transaction_verified !== true ||
      completed.status?.cancelled !== false ||
      completed.status?.user_cancelled !== false ||
      completed.transaction?.txid !== txid ||
      completed.transaction?.verified !== true ||
      completed.metadata?.idempotency_key !== idempotencyKey ||
      String(completed.metadata?.database_id) !== String(recordId)
    ) {
      throw new Error("Pi payment verification incomplete");
    }

    // 10. Mark the payment as completed
    await sql`
      UPDATE a2u_transactions
      SET status = 'completed',
          updated_at = NOW()
      WHERE id = ${recordId}
    `;

    return res.status(200).json({
      success: true,
      status: "completed",
      amount,
      payment_id: paymentId,
      transaction_id: txid
    });

  } catch (error) {
    console.error("A2U payout error:", error);

    if (sql && recordId) {
      try {
        await sql`
          UPDATE a2u_transactions
          SET status = 'needs_recovery',
              updated_at = NOW()
          WHERE id = ${recordId}
            AND status != 'completed'
        `;
      } catch (dbError) {
        console.error("A2U recovery record error:", dbError);
      }
    }

    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        error: "Duplicate recipient or active payment conflict"
      });
    }

    return res.status(500).json({
      success: false,
      error: "Payment processing failed. Check the transaction record before retrying."
    });
  }
};
