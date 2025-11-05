import mysql from "mysql2/promise";

// Create a pool for multiple simultaneous connections
const pool = mysql.createPool({

  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "university_portal",
  queueLimit: 0,

  connectionLimit: 10,
});

// Test the connection
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log("✅ Connected to MySQL database");
    connection.release();
  } catch (err) {
    console.error("❌ DB connection failed:", err.message);
  }
})();

export default pool;
