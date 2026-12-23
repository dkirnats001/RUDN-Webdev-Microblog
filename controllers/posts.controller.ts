import type { Request, Response } from "express"
import * as service from "../services/posts.service.ts"
import { parseFeed } from "./params.ts"

export async function list(req: Request, res: Response) {
  res.json(await service.list(parseFeed(req.query)))
}

export async function get(_req: Request, res: Response) {
  res.json(await service.get(res.locals.id))
}

export async function create(req: Request, res: Response) {
  const item = await service.create(req.body)
  res.status(201).json(item)
}

export async function update(req: Request, res: Response) {
  res.json(await service.update(res.locals.id, req.body))
}

export async function remove(_req: Request, res: Response) {
  await service.remove(res.locals.id)
  res.status(204).end()
}
