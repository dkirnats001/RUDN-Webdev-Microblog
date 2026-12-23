import type { Request, Response } from "express"
import * as service from "../services/comments.service.ts"

export async function list(_req: Request, res: Response) {
  res.json(await service.list(res.locals.id))
}

export async function create(req: Request, res: Response) {
  const item = await service.create(res.locals.id, req.body)
  res.status(201).json(item)
}

export async function update(req: Request, res: Response) {
  res.json(await service.update(res.locals.id, req.body))
}

export async function remove(_req: Request, res: Response) {
  await service.remove(res.locals.id)
  res.status(204).end()
}
