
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
        error: "Pi API key is not configured"
      });
    }

    const authHeader = req.headers.authorization || "";
    const accessToken = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : "";

    if (!accessToken) {
      return res.status(401).json({
        error: "Missing Pi access token"
      });
    }

    const { paymentId, txid } = req.body || {};

    if (
      typeof paymentId !== "string" ||
      !/^[a-zA-Z0-9_-]+$/.test(paymentId) ||
      typeof txid !== "string" ||
      !/^[a-fA-F0-9]{64}$/.test(txid)
    ) {
      return res.status(400).json({
        error: "Invalid payment ID or transaction ID"
      });
    }

    const baseUrl = "https://api.minepi.com/v2";

    // Verify Pi user
    const userResponse = await fetch(`${baseUrl}/me`, {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    });

    if (!userResponse.ok) {
      return res.status(401).json({
        error: "Pi user verification failed"
      });
    }

    const user = await userResponse.json();

    // Retrieve payment details
    const paymentResponse = await fetch(
      `${baseUrl}/payments/${encodeURIComponent(paymentId)}`,
      {
        headers: {
          Authorization: `Key ${apiKey}`
        }
      }
    );

    const payment = await paymentResponse.json();

    if (!paymentResponse.ok) {
      return res.status(paymentResponse.status).json({
        error: "Could not retrieve payment"
      });
    }

    if (payment.user_uid !== user.uid) {
      return res.status(403).json({
        error: "Payment does not belong to this user"
      });
    }

    if (payment.status?.developer_completed) {
      return res.status(200).json({
        success: true,
        alreadyCompleted: true
      });
    }

    if (
      !payment.status?.developer_approved ||
      payment.status?.cancelled ||
      payment.status?.user_cancelled
    ) {
      return res.status(400).json({
        error: "Payment is not ready for completion"
      });
    }

    // Complete payment through Pi Platform API
    const completionResponse = await fetch(
      `${baseUrl}/payments/${encodeURIComponent(paymentId)}/complete`,
      {
        method: "POST",
        headers: {
          Authorization: `Key ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ txid })
      }
    );

    const result = await completionResponse.json();

    return res.status(completionResponse.status).json(result);

  } catch (error) {
    console.error("Pi payment completion error:", error);

    return res.status(500).json({
      error: "Payment completion server error"
    });
  }
};

