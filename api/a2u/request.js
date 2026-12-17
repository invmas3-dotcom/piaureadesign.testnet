
module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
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
        success: false,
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
        success: false,
        error: "Pi authentication failed"
      });
    }

    const data = await piResponse.json();
    const user = data.user || data;

    if (!user.uid) {
      return res.status(401).json({
        success: false,
        error: "Verified Pi UID not found"
      });
    }

    return res.status(200).json({
      success: true,
      verified: true,
      username: user.username
    });

  } catch (error) {
    console.error("A2U request verification error:", error);

    return res.status(500).json({
      success: false,
      error: "Server verification error"
    });
  }
};

