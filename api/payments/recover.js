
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

    const { paymentId, txid: submittedTxid } = req.body || {};

    if (
  typeof paymentId !== "string" ||
  !paymentId.trim() ||
  typeof submittedTxid !== "string" ||
  !/^[a-fA-F0-9]{64}$/.test(submittedTxid)
) {
      return res.status(400).json({
        error: "Invalid payment data"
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
        error: "Pi payment lookup failed"
      });
    }
    // Verify the authenticated Pi user
const authHeader = req.headers.authorization || "";
const accessToken = authHeader.startsWith("Bearer ")
  ? authHeader.slice(7)
  : "";

if (!accessToken) {
  return res.status(401).json({
    error: "Authentication required"
  });
}

const userRes = await fetch(`${base}/me`, {
  headers: {
    Authorization: `Bearer ${accessToken}`
  }
});

if (!userRes.ok) {
  return res.status(401).json({
    error: "Pi user verification failed"
  });
}

const user = await userRes.json();

if (!user.uid || payment.user_uid !== user.uid) {
  return res.status(403).json({
    error: "Payment does not belong to this user"
  });
}

    // Verify application payment details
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
        error: "Payment does not match this application"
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

    // Verify the actual blockchain transaction
    const txid = payment.transaction?.txid;

if (
  !payment.status?.developer_approved ||
  !payment.status?.transaction_verified ||
  typeof txid !== "string" ||
  txid !== submittedTxid
) {
      return res.status(409).json({
        error: "Payment transaction is not verified"
      });
    }

    // Complete the existing payment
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
