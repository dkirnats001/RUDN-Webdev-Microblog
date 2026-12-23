import type { RequestHandler } from "express"
import { InvalidInput, type Feed } from "../types/models.ts"

function positive(value: unknown): number {
  if (typeof value !== "string" || !/^\d+$/.test(value.trim()) ||
      !Number.isSafeInteger(Number(value)) || Number(value) < 1) {
    throw new InvalidInput("Ожидается целое положительное число")
  }
  return Number(value)
}

export const checkId: RequestHandler = (req, res, next) => {
  res.locals.id = positive(req.params.id ?? req.params.postId)
  next()
}

export function parseFeed(query: Record<string, unknown>): Feed {
  const { authorId, q, sort = "new", limit = "10", page = "1" } = query
  const size = positive(limit)
  if (size > 50) throw new InvalidInput("Максимум 50 постов")
  if (q !== undefined && typeof q !== "string") throw new InvalidInput("q должен быть строкой")
  const order = typeof sort === "string" ? sort.trim() : ""
  if (order !== "new" && order !== "old" && order !== "title") {
    throw new InvalidInput("Допустимая сортировка — new, old или title")
  }
  return {
    authorId: authorId === undefined ? undefined : positive(authorId),
    q: q?.trim(), sort: order, limit: size, page: positive(page)
  }
}
