
module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const apiKey = process.env.PI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "Pi API key missing"
      });
    }

    const { paymentId } = req.body || {};

    if (
      typeof paymentId !== "string" ||
      !paymentId.trim()
    ) {
      return res.status(400).json({
        error: "Invalid payment ID"
      });
    }

    const base = "https://api.minepi.com/v2";
    const headers = {
      Authorization: `Key ${apiKey}`,
      "Content-Type": "application/json"
    };

    // Retrieve payment directly from Pi
    const paymentRes = await fetch(
      `${base}/payments/${encodeURIComponent(paymentId)}`,
      { headers }
    );

    const payment = await paymentRes.json();

    if (!paymentRes.ok) {
      return res.status(502).json({
        error: "Pi payment verification failed"
      });
    }

    // Verify payment belongs to this app
    if (
      payment.identifier !== paymentId ||
      payment.amount !== 0.1 ||
      payment.memo !== "PI Aurea Design - Testnet Payment" ||
      payment.metadata?.purpose !== "testnet_payment" ||
      payment.metadata?.app !== "piaureadesign" ||
      payment.direction !== "user_to_app" ||
      payment.network !== "Pi Testnet"
    ) {
      return res.status(403).json({
        error: "Payment does not belong to this app"
      });
    }

    if (
      payment.status?.cancelled ||
      payment.status?.user_cancelled
    ) {
      return res.status(400).json({
        error: "Payment was cancelled"
      });
    }

    if (payment.status?.developer_completed) {
      return res.status(200).json({
        success: true,
        alreadyCompleted: true
      });
    }

    const txid = payment.transaction?.txid;

    if (
      !payment.status?.developer_approved ||
      !payment.status?.transaction_verified ||
      payment.transaction?.verified !== true ||
      typeof txid !== "string" ||
      !/^[a-fA-F0-9]{64}$/.test(txid)
    ) {
      return res.status(409).json({
        error: "Payment transaction is not verified or approved"
      });
    }

    // Complete the existing verified payment
    const completeRes = await fetch(
      `${base}/payments/${encodeURIComponent(paymentId)}/complete`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({ txid })
      }
    );

    const result = await completeRes.json();

    if (
      !completeRes.ok ||
      !result.status?.developer_completed ||
      !result.status?.transaction_verified
    ) {
      return res.status(502).json({
        error: "Pi did not confirm payment recovery"
      });
    }

    return res.status(200).json({
      success: true,
      recovered: true,
      completed: true
    });

  } catch (error) {
    console.error("Pi recovery error:", error);

    return res.status(500).json({
      error: "Payment recovery server error"
    });
  }
};
