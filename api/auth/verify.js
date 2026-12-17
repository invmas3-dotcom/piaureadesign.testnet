
module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const authHeader = req.headers.authorization || "";
    const accessToken = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : "";

    if (!accessToken) {
      return res.status(401).json({
        error: "Missing Pi access token"
      });
    }

    const piResponse = await fetch(
      "https://api.minepi.com/v2/me",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      }
    );

    if (!piResponse.ok) {
      return res.status(401).json({
        error: "Pi authentication failed"
      });
    }

    const user = await piResponse.json();
return res.status(200).json({
  success: true,
  uid: user.uid,
  username: user.username,
  wallet_address: user.wallet_address
});

  } catch (error) {
    console.error("Pi verification error:", error);

    return res.status(500).json({
      error: "Server verification error"
    });
  }
};
