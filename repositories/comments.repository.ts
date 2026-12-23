import { pool } from "../db/pool.ts"
import type { CommentInput } from "../types/models.ts"

type Row = {
  id: number
  post_id: number
  body: string
  author_id: number
  display_name: string
  created_at: Date
}

function mapRow(row: Row) {
  return {
    id: row.id,
    postId: row.post_id,
    body: row.body,
    author: { id: row.author_id, displayName: row.display_name },
    createdAt: row.created_at.toISOString()
  }
}

const select = `
  SELECT t.id, t.post_id, t.body, t.author_id, t.created_at, u.display_name
  FROM comments t JOIN users u ON u.id = t.author_id`

export async function list(postId: number) {
  const result = await pool.query<Row>(
    select + " WHERE t.post_id = $1::bigint ORDER BY t.created_at, t.id", [postId])
  return result.rows.map(mapRow)
}

export async function find(id: number) {
  const result = await pool.query<Row>(select + " WHERE t.id = $1::bigint", [id])
  return result.rows[0] && mapRow(result.rows[0])
}

export async function create(postId: number, data: CommentInput) {
  const result = await pool.query<{ id: number }>(
    "INSERT INTO comments (post_id, body, author_id) VALUES ($1, $2, $3) RETURNING id",
    [postId, data.body, data.authorId])
  return find(result.rows[0].id)
}

export async function update(id: number, data: Pick<CommentInput, "body">) {
  const result = await pool.query(
    "UPDATE comments SET body = $2 WHERE id = $1::bigint",
    [id, data.body])
  if (!result.rowCount) return undefined
  return find(id)
}

export async function remove(id: number) {
  const result = await pool.query("DELETE FROM comments WHERE id = $1::bigint", [id])
  return result.rowCount === 1
}
