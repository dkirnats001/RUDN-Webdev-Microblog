import { readFile } from "node:fs/promises"
import { pool } from "./pool.ts"

async function reset() {
  const schema = await readFile(new URL("./schema.sql", import.meta.url), "utf8")
  const seed = await readFile(new URL("./seed.sql", import.meta.url), "utf8")
  const client = await pool.connect()
  try {
    await client.query("BEGIN")
    await client.query(schema)
    await client.query(seed)
    await client.query("COMMIT")
    console.log("Готово. Созданы 3 пользователя, 5 постов и 5 комментариев.")
  } catch (error) {
    await client.query("ROLLBACK")
    throw error
  } finally {
    client.release()
  }
}

try {
  await reset()
} finally {
  await pool.end()
}
