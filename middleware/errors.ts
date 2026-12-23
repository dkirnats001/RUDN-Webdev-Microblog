import type { ErrorRequestHandler, RequestHandler } from "express"
import { InvalidInput, Missing, Conflict } from "../types/models.ts"

export const notFound: RequestHandler = (_req, res) => {
  res.status(404).json({ error: "Маршрут не найден" })
}

export const handleError: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  if (error instanceof InvalidInput || error instanceof Missing || error instanceof Conflict) {
    const status = error instanceof Missing ? 404 : error instanceof Conflict ? 409 : 400
    res.status(status).json({ error: error.message })
  } else if (error instanceof URIError ||
    (error instanceof Error && "status" in error && typeof error.status === "number" &&
      error.status >= 400 && error.status < 500)) {
    res.status(400).json({ error: "Проверь адрес и формат JSON" })
  } else {
    res.status(500).json({ error: "Внутренняя ошибка сервера" })
  }
}
