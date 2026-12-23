import { pool } from "../db/pool.ts"
import type { Feed, PostInput, PostPatch } from "../types/models.ts"

type Row = {
  id: number
  title: string
  comments_count: number
  body: string
  author_id: number
  display_name: string
  created_at: Date
}

function mapRow(row: Row) {
  return {
    id: row.id,
    title: row.title,
    commentsCount: row.comments_count,
    body: row.body,
    author: { id: row.author_id, displayName: row.display_name },
    createdAt: row.created_at.toISOString()
  }
}

const select = `
  SELECT t.id, t.title, t.body, t.author_id, t.created_at, u.display_name,
    COALESCE(c.total, 0) AS comments_count
  FROM posts t JOIN users u ON u.id = t.author_id
  LEFT JOIN (
    SELECT post_id, COUNT(*)::int AS total FROM comments GROUP BY post_id
  ) c ON c.post_id = t.id`

const order = {
  new: "t.created_at DESC, t.id DESC",
  old: "t.created_at ASC, t.id ASC",
  title: "t.title ASC, t.id ASC"
}

export async function list(feed: Feed) {
  const values: (number | string)[] = [feed.limit, (feed.page - 1) * feed.limit]
  const filters: string[] = []
  if (feed.authorId) {
    values.push(feed.authorId)
    filters.push("t.author_id = $" + values.length + "::bigint")
  }
  if (feed.q) {
    values.push(feed.q)
    filters.push("strpos(lower(t.title), lower($" + values.length + ")) > 0")
  }
  const where = filters.length ? " WHERE " + filters.join(" AND ") : ""
  const sql = select + where + " ORDER BY " + order[feed.sort] + " LIMIT $1 OFFSET $2"
  const result = await pool.query<Row>(sql, values)
  return result.rows.map(mapRow)
}

export async function find(id: number) {
  const result = await pool.query<Row>(select + " WHERE t.id = $1::bigint", [id])
  return result.rows[0] && mapRow(result.rows[0])
}

export async function create(data: PostInput) {
  const result = await pool.query<{ id: number }>(
    "INSERT INTO posts (title, body, author_id) VALUES ($1, $2, $3) RETURNING id",
    [data.title, data.body, data.authorId])
  return find(result.rows[0].id)
}

export async function update(id: number, data: PostPatch) {
  const result = await pool.query(
    "UPDATE posts SET title = COALESCE($3, title), body = COALESCE($2, body) WHERE id = $1::bigint",
    [id, data.body, data.title])
  if (!result.rowCount) return undefined
  return find(id)
}

export async function remove(id: number) {
  const result = await pool.query("DELETE FROM posts WHERE id = $1::bigint", [id])
  return result.rowCount === 1
}
