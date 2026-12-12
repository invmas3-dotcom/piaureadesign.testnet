
module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const apiKey = process.env.PI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "Pi API key missing" });
    }

    const token = (req.headers.authorization || "").replace(/^Bearer /, "");
    if (!token) {
      return res.status(401).json({ error: "Missing access token" });
    }

    const { paymentId, txid } = req.body || {};

    if (
      typeof paymentId !== "string" ||
      !paymentId.trim() ||
      typeof txid !== "string" ||
      !/^[a-fA-F0-9]{64}$/.test(txid)
    ) {
      return res.status(400).json({ error: "Invalid payment data" });
    }

    const base = "https://api.minepi.com/v2";

    // Verify logged-in user
    const userRes = await fetch(`${base}/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (!userRes.ok) {
      return res.status(401).json({ error: "User verification failed" });
    }

    const user = await userRes.json();

    // Retrieve payment
    const paymentRes = await fetch(
      `${base}/payments/${encodeURIComponent(paymentId)}`,
      {
        headers: { Authorization: `Key ${apiKey}` }
      }
    );

    const payment = await paymentRes.json();

    if (!paymentRes.ok) {
      return res.status(paymentRes.status).json({
        error: "Payment lookup failed"
      });
    }

    if (payment.user_uid !== user.uid) {
      return res.status(403).json({ error: "Wrong payment owner" });
    }

    // Validate Testnet payment details
    if (
      payment.amount !== 0.1 ||
      payment.memo !== "PI Aurea Design - Testnet Payment" ||
      payment.metadata?.purpose !== "testnet_payment" ||
      payment.metadata?.app !== "piaureadesign" ||
      payment.direction !== "user_to_app" ||
      payment.network !== "Pi Testnet"
    ) {
      return res.status(400).json({
        error: "Payment details do not match Testnet test"
      });
    }

    if (payment.status?.cancelled || payment.status?.user_cancelled) {
      return res.status(400).json({ error: "Payment cancelled" });
    }

    if (payment.status?.developer_completed) {
      return res.status(200).json({
        success: true,
        alreadyCompleted: true
      });
    }

    if (!payment.status?.developer_approved) {
      return res.status(400).json({
        error: "Payment has not been approved"
      });
    }

    // Verify blockchain transaction
    if (
      !payment.status?.transaction_verified ||
      !payment.transaction?.verified ||
      payment.transaction.txid !== txid
    ) {
      return res.status(400).json({
        error: "Blockchain transaction is not verified"
      });
    }

    // Complete payment with Pi
    const completeRes = await fetch(
      `${base}/payments/${encodeURIComponent(paymentId)}/complete`,
      {
        method: "POST",
        headers: {
          Authorization: `Key ${apiKey}`,
          "Content-Type": "application/json"
        },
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
        error: "Pi did not confirm payment completion"
      });
    }

    return res.status(200).json({
      success: true,
      completed: true,
      paymentId: result.identifier,
      txid: result.transaction?.txid
    });

  } catch (error) {
    console.error("Pi completion error:", error);

    return res.status(500).json({
      error: "Payment completion server error"
    });
  }
};
