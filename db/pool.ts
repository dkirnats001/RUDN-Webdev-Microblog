import { Pool } from "pg"

const connectionString = process.env.DATABASE_URL
if (!connectionString) throw new Error("Укажи DATABASE_URL в .env")

export const pool = new Pool({
  connectionString,
  connectionTimeoutMillis: 30000
})
pool.on("error", () => console.error("Соединение с PostgreSQL прервано"))
