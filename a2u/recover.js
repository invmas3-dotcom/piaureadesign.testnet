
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
  const expectedToken = `Bearer ${adminToken || ""}`;

  if (
    !adminToken ||
    suppliedToken.length !== expectedToken.length ||
    !crypto.timingSafeEqual(
      Buffer.from(suppliedToken),
      Buffer.from(expectedToken)
    )
  ) {
    return res.status(401).json({
      success: false,
      error: "Unauthorized"
    });
  }

  if (!process.env.PI_API_KEY || !process.env.DATABASE_URL) {
    return res.status(500).json({
      success: false,
      error: "Server configuration missing"
    });
  }

  const sql = neon(process.env.DATABASE_URL);
  const baseUrl = "https://api.minepi.com/v2";

  try {
    const response = await fetch(
      `${baseUrl}/payments/incomplete_server_payments`,
      {
        method: "GET",
        headers: {
          Authorization: `Key ${process.env.PI_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    if (!response.ok) {
      return res.status(502).json({
        success: false,
        error: "Could not retrieve incomplete Pi payments"
      });
    }

    const data = await response.json();
    const payments = data.incomplete_server_payments || [];
    const results = [];

    for (const payment of payments) {
      const paymentId = payment.identifier;
      const metadata = payment.metadata || {};
      const txid = payment.transaction?.txid;
      const verified = payment.transaction?.verified === true;

      if (!paymentId) {
        results.push({
          status: "missing_payment_id"
        });
        continue;
      }

      let rows = await sql`
        SELECT id, recipient_uid, amount, memo,
               status, transaction_id, payment_id,
               idempotency_key
        FROM a2u_transactions
        WHERE payment_id = ${paymentId}
        LIMIT 1
      `;

      if (rows.length === 0 && metadata.idempotency_key) {
        rows = await sql`
          SELECT id, recipient_uid, amount, memo,
                 status, transaction_id, payment_id,
                 idempotency_key
          FROM a2u_transactions
          WHERE idempotency_key = ${metadata.idempotency_key}
          LIMIT 1
        `;
      }

      if (rows.length === 0 && metadata.database_id) {
        const databaseId = Number(metadata.database_id);

        if (Number.isSafeInteger(databaseId) && databaseId > 0) {
          rows = await sql`
            SELECT id, recipient_uid, amount, memo,
                   status, transaction_id, payment_id,
                   idempotency_key
            FROM a2u_transactions
            WHERE id = ${databaseId}
            LIMIT 1
          `;
        }
      }

      if (rows.length === 0) {
        results.push({
          payment_id: paymentId,
          status: "not_found_in_database"
        });
        continue;
      }

      const record = rows[0];

      if (record.status === "completed") {
        results.push({
          payment_id: paymentId,
          status: "already_completed"
        });
        continue;
      }

      if (
        record.payment_id &&
        record.payment_id !== paymentId
      ) {
        results.push({
          payment_id: paymentId,
          status: "payment_id_mismatch"
        });
        continue;
      }
if (
  payment.user_uid !== record.recipient_uid ||
  Number(payment.amount) !== Number(record.amount) ||
  payment.memo !== record.memo ||
  payment.direction !== "app_to_user" ||
  payment.network !== "Pi Testnet" ||
  payment.status?.cancelled === true ||
  payment.status?.user_cancelled === true
) {
      direction !== "app_to_user"
      ) {
        results.push({
          payment_id: paymentId,
          status: "payment_data_mismatch"
        });
        continue;
      }

      if (
        metadata.idempotency_key &&
        metadata.idempotency_key !== record.idempotency_key
      ) {
        results.push({
          payment_id: paymentId,
          status: "idempotency_mismatch"
        });
        continue;
      }

      if (
        metadata.database_id &&
        String(record.id) !== String(metadata.database_id)
      ) {
        results.push({
          payment_id: paymentId,
          status: "database_id_mismatch"
        });
        continue;
      }

      if (!txid || !verified) {
        results.push({
          payment_id: paymentId,
          status: "awaiting_verified_transaction"
        });
        continue;
      }

      if (
        record.transaction_id &&
        record.transaction_id !== txid
      ) {
        results.push({
          payment_id: paymentId,
          status: "transaction_id_mismatch"
        });
        continue;
      }

      if (payment.status?.cancelled === true) {
        results.push({
          payment_id: paymentId,
          status: "payment_cancelled"
        });
        continue;
      }

      const completeResponse = await fetch(
        `${baseUrl}/payments/${encodeURIComponent(paymentId)}/complete`,
        {
          method: "POST",
          headers: {
            Authorization: `Key ${process.env.PI_API_KEY}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ txid })
        }
      );

      if (!completeResponse.ok) {
        results.push({
          payment_id: paymentId,
          status: "completion_failed"
        });
        continue;
      }

      const completed = await completeResponse.json();

      if (
        completed.identifier !== paymentId ||
        completed.status?.developer_completed !== true ||
        completed.status?.transaction_verified !== true ||
        completed.transaction?.txid !== txid ||
        completed.transaction?.verified !== true
      ) {
        results.push({
          payment_id: paymentId,
          status: "completion_not_verified"
        });
        continue;
      }

      await sql`
        UPDATE a2u_transactions
        SET payment_id = ${paymentId},
            transaction_id = ${txid},
            status = 'completed',
            updated_at = NOW()
        WHERE id = ${record.id}
          AND status != 'completed'
      `;

      results.push({
        payment_id: paymentId,
        status: "completed"
      });
    }

    return res.status(200).json({
      success: true,
      checked: payments.length,
      results
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: "Recovery processing failed"
    });
  }
};
