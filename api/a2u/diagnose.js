const PiNetworkModule = require("pi-backend");
const PiNetwork = PiNetworkModule.default || PiNetworkModule;
const crypto = require("crypto");

module.exports = async (req, res) => {
  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      error: "Method not allowed"
    });
  }

  const suppliedToken = req.headers.authorization || "";
  const expectedToken = `Bearer ${process.env.A2U_ADMIN_TOKEN}`;

  const suppliedBuffer = Buffer.from(suppliedToken);
  const expectedBuffer = Buffer.from(expectedToken);

  if (
    suppliedBuffer.length !== expectedBuffer.length ||
    !crypto.timingSafeEqual(suppliedBuffer, expectedBuffer)
  ) {
    return res.status(401).json({
      success: false,
      error: "Unauthorized"
    });
  }

  if (
    !process.env.PI_API_KEY ||
    !process.env.PI_WALLET_PRIVATE_SEED
  ) {
    return res.status(500).json({
      success: false,
      error: "Pi configuration missing"
    });
  }

  try {
    const pi = new PiNetwork(
  process.env.PI_API_KEY,
  process.env.PI_WALLET_PRIVATE_SEED
);

    const response = await pi.getIncompleteServerPayments();

const payments = response?.incomplete_server_payments;

if (!Array.isArray(payments)) {
  return res.status(500).json({
    success: false,
    error: "Unexpected Pi response structure"
  });
}

    const results = payments.map(payment => ({
      payment_id: payment.identifier || null,
      user_uid: payment.user_uid || null,
      amount: payment.amount ?? null,
      memo: payment.memo || null,
      direction: payment.direction || null,
      network: payment.network || null,
      status: payment.status || null,
      transaction: payment.transaction
        ? {
            txid: payment.transaction.txid || null,
            verified: payment.transaction.verified
          }
        : null,
      metadata: payment.metadata || null
    }));

    return res.status(200).json({
      success: true,
      count: results.length,
      payments: results
    });

  } catch (error) {
    console.error("A2U diagnostic error:", error?.message);

    return res.status(500).json({
      success: false,
      error: "Diagnostic check failed"
    });
  }
};
