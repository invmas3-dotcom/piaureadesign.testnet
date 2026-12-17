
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

  const adminToken = process.env.A2U_ADMIN_TOKEN;
  const suppliedToken = req.headers.authorization || "";

  if (
    !adminToken ||
    !suppliedToken.startsWith("Bearer ") ||
    suppliedToken.length !== adminToken.length + 7 ||
    !crypto.timingSafeEqual(
      Buffer.from(suppliedToken),
      Buffer.from(`Bearer ${adminToken}`)
    )
  ) {
    return res.status(401).json({
      success: false,
      error: "Unauthorized"
    });
  }

  const {
    recipient_uid,
    amount,
    memo,
    idempotency_key
  } = req.body || {};

  if (
    typeof recipient_uid !== "string" ||
    !recipient_uid.trim() ||
    typeof amount !== "number" ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    amount > 0.1 ||
    typeof memo !== "string" ||
    !memo.trim() ||
    typeof idempotency_key !== "string" ||
    !/^[a-zA-Z0-9_-]{16,100}$/.test(idempotency_key)
  ) {
    return res.status(400).json({
      success: false,
      error: "Invalid payment data"
    });
  }

  if (
    !process.env.PI_API_KEY ||
    !process.env.PI_WALLET_PRIVATE_SEED ||
    !process.env.DATABASE_URL
  ) {
    return res.status(500).json({
      success: false,
      error: "Server configuration missing"
    });
  }

  const sql = neon(process.env.DATABASE_URL);

  let recordId;
  let paymentId;

  try {
    const inserted = await sql`
      INSERT INTO a2u_transactions
      (recipient_uid, amount, memo, status, idempotency_key)
      VALUES (
        ${recipient_uid.trim()},
        ${amount},
        ${memo.trim()},
        'pending',
        ${idempotency_key}
      )
      ON CONFLICT (idempotency_key) DO NOTHING
      RETURNING id
    `;

        if (inserted.length === 0) {
      return res.status(409).json({
        success: false,
        error: "This idempotency key was already used. Do not retry."
      });
    }

    recordId = inserted[0].id;

await sql`
  UPDATE a2u_transactions
  SET status = 'pending',
      updated_at = NOW()
  WHERE id = ${recordId}
`;

    const pi = new PiNetwork(
      process.env.PI_API_KEY,
      process.env.PI_WALLET_PRIVATE_SEED
    );

    paymentId = await pi.createPayment({
      amount,
      memo: memo.trim(),
      metadata: {
        idempotency_key,
        database_id: String(recordId)
      },
      uid: recipient_uid.trim()
    });

    await sql`
      UPDATE a2u_transactions
      SET payment_id = ${paymentId},
          updated_at = NOW()
      WHERE id = ${recordId}
    `;

    const txid = await pi.submitPayment(paymentId);

    await sql`
      UPDATE a2u_transactions
      SET transaction_id = ${txid},
          status = 'submitted',
          updated_at = NOW()
      WHERE id = ${recordId}
    `;

const completed = await pi.completePayment(paymentId, txid);

if (
  !completed ||
  completed.identifier !== paymentId ||
  completed.user_uid !== recipient_uid.trim() ||
  Number(completed.amount) !== amount ||
  completed.memo !== memo.trim() ||
  completed.direction !== "app_to_user" ||
  completed.network !== "Pi Testnet" ||
  completed.status?.developer_completed !== true ||
  completed.status?.transaction_verified !== true ||
  completed.status?.cancelled !== false ||
  completed.status?.user_cancelled !== false ||
  completed.transaction?.txid !== txid ||
  completed.transaction?.verified !== true ||
  completed.metadata?.idempotency_key !== idempotency_key ||
  String(completed.metadata?.database_id) !== String(recordId)
) {
  throw new Error("Pi payment verification incomplete");
}

await sql`
  UPDATE a2u_transactions
  SET status = 'completed',
      updated_at = NOW()
  WHERE id = ${recordId}
`;


    return res.status(200).json({
      success: true,
      status: "completed",
      payment_id: paymentId,
      transaction_id: txid,
      recipient_uid,
      amount,
      payment: completed
    });

        } catch (error) {

    if (recordId) {
      try {
        await sql`
          UPDATE a2u_transactions
          SET status = 'needs_recovery',
              updated_at = NOW()
          WHERE id = ${recordId}
            AND status != 'completed'
        `;
      } catch (_) {}
    }

    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        error: "A payment conflict occurred. Check the transaction record before retrying."
      });
    }

    return res.status(500).json({
      success: false,
      error: "Payment processing failed. Check the transaction record before any retry."
    });
  }
};

