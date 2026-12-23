import * as repo from "../repositories/posts.repository.ts"
import * as users from "../repositories/users.repository.ts"
import { Missing, InvalidInput, type PostInput, type Feed, type PostPatch } from "../types/models.ts"

export async function list(feed: Feed) {
  return repo.list(feed)
}

export async function get(id: number) {
  const item = await repo.find(id)
  if (!item) throw new Missing("Пост не найден")
  return item
}

export async function create(data: PostInput) {
  if (!await users.find(data.authorId)) throw new InvalidInput("Автор не найден")
  return repo.create(data)
}

export async function update(id: number, data: PostPatch) {
  const item = await repo.update(id, data)
  if (!item) throw new Missing("Пост не найден")
  return item
}

export async function remove(id: number) {
  if (!await repo.remove(id)) throw new Missing("Пост не найден")
}
