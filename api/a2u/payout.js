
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
  let pi;
  let recordId = null;
  let paymentId = null;
  let reservationCreated = false;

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

    const userData = await piResponse.json();
    const user = userData.user || userData;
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

    // Initialize Testnet App Wallet SDK
    pi = new PiNetwork(
      process.env.PI_API_KEY,
      process.env.PI_WALLET_PRIVATE_SEED
    );

    // 3. Prepare payment data
    const amount = 0.1;
    const memo = "PI Aurea Design Testnet reward";
    const idempotencyKey = crypto.randomUUID();

    // 4. Reserve a slot through the SQL function
    const reservation = await sql`
      SELECT *
      FROM reserve_a2u_payment(
        ${recipientUid},
        ${idempotencyKey},
        ${memo}
      )
    `;

    if (!reservation.length || !reservation[0].success) {
      return res.status(409).json({
        success: false,
        error: reservation[0]?.message ||
          "Payment reservation failed"
      });
    }

    recordId = reservation[0].transaction_id;
    reservationCreated = true;

    // 5. Create the App-to-User payment
    console.log("A2U STEP: Starting createPayment");
    paymentId = await pi.createPayment({
      amount,
      memo,
      metadata: {
        idempotency_key: idempotencyKey,
        database_id: String(recordId)
      },
      uid: recipientUid
    });
console.log("A2U STEP: createPayment returned");
    if (!paymentId || typeof paymentId !== "string") {
      throw new Error("Pi payment ID was not returned");
    }

    // 6. Save the Pi payment ID immediately
    await sql`
      UPDATE a2u_transactions
      SET payment_id = ${paymentId},
          updated_at = NOW()
      WHERE id = ${recordId}
    `;

    // 7. Submit payment to Pi blockchain
    const txid = await pi.submitPayment(paymentId);

    if (!txid || typeof txid !== "string") {
      throw new Error("Pi transaction ID was not returned");
    }

    await sql`
      UPDATE a2u_transactions
      SET transaction_id = ${txid},
          status = 'submitted',
          updated_at = NOW()
      WHERE id = ${recordId}
    `;

    // 8. Complete payment
    const completed = await pi.completePayment(
      paymentId,
      txid
    );

    // 9. Verify the documented PaymentDTO fields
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

    // 10. Mark payment completed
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
   console.error("A2U payout error:", {
  message: error?.message,
  status: error?.response?.status,
  responseData: error?.response?.data
});
console.error("A2U ERROR FULL:", JSON.stringify({
  message: error?.message,
  status: error?.response?.status,
  data: error?.response?.data,
  stack: String(error?.stack || "").slice(0, 600)
}));
    let confirmedCancelled = false;

    // Release reservation only when Pi confirms cancellation
    // and confirms that no blockchain transaction exists.
    if (pi && paymentId) {
      try {
        const payment = await pi.getPayment(paymentId);

        confirmedCancelled =
          payment &&
          payment.identifier === paymentId &&
          (
            payment.status?.cancelled === true ||
            payment.status?.user_cancelled === true
          ) &&
          payment.transaction === null;
      } catch (verificationError) {
        console.error(
          "Pi cancellation verification error:",
          verificationError
        );
      }
    }

    if (sql && reservationCreated && recordId) {
      try {
        if (confirmedCancelled) {
          await sql`
            UPDATE a2u_transactions
            SET status = 'cancelled',
                updated_at = NOW()
            WHERE id = ${recordId}
              AND status IN (
                'pending',
                'submitted',
                'needs_recovery'
              )
          `;
        } else {
          await sql`
            UPDATE a2u_transactions
            SET status = 'needs_recovery',
                updated_at = NOW()
            WHERE id = ${recordId}
              AND status != 'completed'
          `;
        }
      } catch (dbError) {
        console.error(
          "A2U recovery record error:",
          dbError
        );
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
      error: confirmedCancelled
        ? "Payment cancelled and reservation released"
        : "Payment result uncertain. Reservation retained for recovery."
    });
  }
};
