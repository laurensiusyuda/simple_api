import "dotenv/config";
import mysql from "mysql2/promise";

async function testConnection() {
  try {
    const conn = await mysql.createConnection(process.env.DATABASE_URL);
    await conn.ping();
    console.log("✅ Successfully connected to the database!");
    await conn.end();
    process.exit(0);
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1);
  }
}

testConnection();
