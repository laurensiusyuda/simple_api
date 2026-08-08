import "dotenv/config";
import mariadb from "mariadb";

async function testConnection() {
  try {
    const dbUrl = new URL(process.env.DATABASE_URL);

    const pool = mariadb.createPool({
      host: dbUrl.hostname,
      port: Number(dbUrl.port) || 3306,
      user: dbUrl.username,
      password: dbUrl.password,
      database: dbUrl.pathname.replace("/", ""),
      acquireTimeout: 10000,
    });

    const conn = await pool.getConnection();
    console.log("✅ Successfully connected to the database!");
    conn.release();
    process.exit(0);
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1);
  }
}

testConnection();
