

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

    const { paymentId } = req.body || {};

    if (
      typeof paymentId !== "string" ||
      !/^[a-zA-Z0-9_-]+$/.test(paymentId)
    ) {
      return res.status(400).json({
        error: "Invalid payment ID"
      });
    }

    const baseUrl = "https://api.minepi.com/v2";
    const headers = {
      Authorization: `Key ${apiKey}`
    };

    // Verify the logged-in Pi user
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

    // Retrieve payment details from Pi
    const paymentResponse = await fetch(
      `${baseUrl}/payments/${encodeURIComponent(paymentId)}`,
      { headers }
    );

    const payment = await paymentResponse.json();

    if (!paymentResponse.ok) {
      return res.status(paymentResponse.status).json({
        error: "Could not retrieve Pi payment"
      });
    }

    // Ensure this payment belongs to the logged-in user
    if (payment.user_uid !== user.uid) {
      return res.status(403).json({
        error: "Payment does not belong to this user"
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

    if (payment.status?.developer_approved) {
      return res.status(200).json({
        success: true,
        alreadyApproved: true
      });
    }

    // Approve payment through Pi Platform API
    const approvalResponse = await fetch(
      `${baseUrl}/payments/${encodeURIComponent(paymentId)}/approve`,
      {
        method: "POST",
        headers
      }
    );

    const result = await approvalResponse.json();

    return res.status(approvalResponse.status).json(result);

  } catch (error) {
    console.error("Pi payment approval error:", error);

    return res.status(500).json({
      error: "Payment approval server error"
    });
  }
};
