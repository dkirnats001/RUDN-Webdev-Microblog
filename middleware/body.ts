import type { RequestHandler } from "express"
import { InvalidInput } from "../types/models.ts"

type Rule = (value: unknown) => string | number

export function stringField(name: string, max?: number): Rule {
  return value => {
    const text = typeof value === "string" ? value.trim() : ""
    if (!text || text.includes("\0") || (max && text.length > max)) {
      throw new InvalidInput("Проверь поле " + name)
    }
    return text
  }
}

export const email: Rule = value => {
  const address = stringField("email")(value)
  if (typeof address !== "string" || !/^[^@\s]+@[^@\s]+$/.test(address)) {
    throw new InvalidInput("Некорректный email")
  }
  return address
}

export const authorId: Rule = value => {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value <= 0) {
    throw new InvalidInput("authorId должен быть положительным целым числом")
  }
  return value
}

export function validate(fields: Record<string, Rule>, partial = false): RequestHandler {
  return (req, _res, next) => {
    const input: unknown = req.body
    if (!input || typeof input !== "object" || Array.isArray(input)) {
      throw new InvalidInput("Нужен JSON-объект")
    }
    const data: Record<string, string | number> = {}
    for (const [key, rule] of Object.entries(fields)) {
      if (partial && !Object.hasOwn(input, key)) continue
      data[key] = rule((input as Record<string, unknown>)[key])
    }
    if (!Object.keys(data).length) throw new InvalidInput("Нет полей для изменения")
    req.body = data
    next()
  }
}
