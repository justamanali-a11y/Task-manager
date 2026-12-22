
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "task_manager",

  // Enable TLS for cloud database
  ssl:
    process.env.DB_SSL === "true"
      ? {
          minVersion: "TLSv1.2",
        }
      : undefined,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function testConnection() {
  const connection = await pool.getConnection();

  try {
    await connection.ping();
    console.log("Database connected successfully.");
  } finally {
    connection.release();
  }
}

export default pool;
