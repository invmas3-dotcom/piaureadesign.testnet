const { neon } = require("@neondatabase/serverless");

module.exports = async (req, res) => {
  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      error: "Method not allowed"
    });
  }

  try {
    const databaseUrl = process.env.DATABASE_URL;

    if (!databaseUrl) {
      return res.status(500).json({
        success: false,
        error: "DATABASE_URL is missing"
      });
    }

    const sql = neon(databaseUrl);
    await sql`SELECT 1`;

    return res.status(200).json({
      success: true,
      message: "Neon database connection successful"
    });

  } catch (error) {
    console.error("Database connection test failed:", error.message);

    return res.status(500).json({
      success: false,
      error: "Database connection failed"
    });
  }
};
