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

  try {
    const pi = new PiNetwork(
      process.env.PI_API_KEY,
      process.env.PI_WALLET_PRIVATE_SEED
    );

    const payments = await pi.getIncompleteServerPayments();

    if (!Array.isArray(payments)) {
      throw new Error("Invalid incomplete payments response");
    }

    if (payments.length === 0) {
      return res.status(200).json({
        success: true,
        checked: 0,
        results: [],
        message: "No incomplete Pi payments found"
      });
    }

    const results = [];

    for (const payment of payments) {
      const paymentId = payment.identifier;
      const metadata = payment.metadata || {};

      if (
        !paymentId ||
        !metadata.database_id ||
        !metadata.idempotency_key
      ) {
        results.push({
          status: "missing_payment_metadata"
        });
        continue;
      }

      const databaseId = Number(metadata.database_id);

      if (!Number.isSafeInteger(databaseId) || databaseId <= 0) {
        results.push({
          payment_id: paymentId,
          status: "invalid_database_id"
        });
        continue;
      }

      const rows = await sql`
        SELECT id, recipient_uid, amount, memo,
               status, transaction_id, payment_id,
               idempotency_key
        FROM a2u_transactions
        WHERE id = ${databaseId}
        LIMIT 1
      `;

      if (rows.length === 0) {
        results.push({
          payment_id: paymentId,
          status: "database_record_not_found"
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
        String(record.id) !== String(metadata.database_id) ||
        record.idempotency_key !== metadata.idempotency_key ||
        payment.user_uid !== record.recipient_uid ||
        Number(payment.amount).toFixed(7) !==
          Number(record.amount).toFixed(7) ||
        (payment.memo !== undefined &&
          payment.memo !== record.memo)
      ) {
        results.push({
          payment_id: paymentId,
          status: "payment_data_mismatch"
        });
        continue;
      }
      if (
        payment.direction !== "app_to_user" ||
        payment.network !== "Pi Testnet" ||
        payment.status?.cancelled !== false ||
        payment.status?.user_cancelled !== false ||
        payment.status?.developer_completed !== false
      ) {
        results.push({
          payment_id: paymentId,
          status: "payment_direction_network_or_status_mismatch"
        });
        continue;
      }
      let txid = payment.transaction?.txid || null;

      if (
        record.transaction_id &&
        txid &&
        record.transaction_id !== txid
      ) {
        results.push({
          payment_id: paymentId,
          status: "transaction_id_mismatch"
        });
        continue;
      }

      if (!txid) {
        txid = await pi.submitPayment(paymentId);

        if (!txid || typeof txid !== "string") {
          results.push({
            payment_id: paymentId,
            status: "submission_failed"
          });
          continue;
        }
      } else if (payment.transaction?.verified !== true) {
        results.push({
          payment_id: paymentId,
          status: "transaction_not_verified"
        });
        continue;
      }

      await sql`
        UPDATE a2u_transactions
        SET payment_id = ${paymentId},
            transaction_id = ${txid},
            status = 'submitted',
            updated_at = NOW()
        WHERE id = ${record.id}
          AND status != 'completed'
      `;

      const completed = await pi.completePayment(
        paymentId,
        txid
      );

      if (
  !completed ||
  completed.identifier !== paymentId ||
  completed.user_uid !== record.recipient_uid ||
  Number(completed.amount).toFixed(7) !==
    Number(record.amount).toFixed(7) ||
  completed.memo !== record.memo ||
  completed.direction !== "app_to_user" ||
  completed.network !== "Pi Testnet" ||
  completed.status?.developer_completed !== true ||
  completed.status?.transaction_verified !== true ||
  completed.status?.cancelled !== false ||
  completed.status?.user_cancelled !== false ||
  completed.transaction?.txid !== txid ||
  completed.transaction?.verified !== true ||
  completed.metadata?.idempotency_key !==
    record.idempotency_key ||
  String(completed.metadata?.database_id) !==
    String(record.id)
) {
  results.push({
    payment_id: paymentId,
    status: "completion_not_verified"
  });
  continue;
}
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
      error: "Recovery processing failed. Check the database before retrying."
    });
  }
};
