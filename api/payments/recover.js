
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

    // Retrieve the authoritative payment from Pi
    const paymentRes = await fetch(
      `${base}/payments/${encodeURIComponent(paymentId)}`,
      { headers }
    );

    const payment = await paymentRes.json();

    if (!paymentRes.ok) {
      return res.status(502).json({
        error: "Could not verify payment with Pi"
      });
    }

    // Validate this application's Testnet payment
    if (
      payment.identifier !== paymentId ||
      payment.amount !== 0.1 ||
      payment.memo !== "PI Aurea Design - Testnet Payment" ||
      payment.metadata?.purpose !== "testnet_payment" ||
      payment.metadata?.app !== "piaureadesign" ||
      payment.direction !== "user_to_app" ||
      payment.network !== "Pi Testnet"
    ) {
      return res.status(400).json({
        error: "Payment details do not match"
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

    // Require a verified blockchain transaction
    const txid = payment.transaction?.txid;

    if (
      !txid ||
      !payment.status?.transaction_verified ||
      payment.transaction?.verified !== true
    ) {
      return res.status(409).json({
        error: "Blockchain transaction is not verified yet"
      });
    }

    // Approve if approval is still missing
    if (!payment.status?.developer_approved) {
      const approveRes = await fetch(
        `${base}/payments/${encodeURIComponent(paymentId)}/approve`,
        {
          method: "POST",
          headers
        }
      );

      const approved = await approveRes.json();

      if (
        !approveRes.ok ||
        !approved.status?.developer_approved
      ) {
        return res.status(502).json({
          error: "Payment approval failed"
        });
      }
    }

    // Complete the verified payment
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
