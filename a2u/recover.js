const { neon } = require("@neondatabase/serverless");
const crypto = require("crypto");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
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
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (!process.env.PI_API_KEY || !process.env.DATABASE_URL) {
    return res.status(500).json({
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
        error: "Could not retrieve incomplete Pi payments"
      });
    }

    const data = await response.json();
    const payments = data.incomplete_server_payments || [];
    const results = [];

    for (const payment of payments) {
      const paymentId = payment.identifier;
      const txid = payment.transaction?.txid;
      const verified = payment.transaction?.verified === true;

      if (!paymentId) {
        results.push({ status: "missing_payment_id" });
        continue;
      }

      const rows = await sql`
        SELECT id, status, transaction_id
        FROM a2u_transactions
        WHERE payment_id = ${paymentId}
        LIMIT 1
      `;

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

      await sql`
        UPDATE a2u_transactions
        SET transaction_id = ${txid},
            status = 'completed',
            updated_at = NOW()
        WHERE id = ${record.id}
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
      error: "Recovery processing failed"
    });
  }
};
