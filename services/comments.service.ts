import * as repo from "../repositories/comments.repository.ts"
import * as users from "../repositories/users.repository.ts"
import * as posts from "../repositories/posts.repository.ts"
import { Missing, InvalidInput, type CommentInput } from "../types/models.ts"

export async function list(postId: number) {
  if (!await posts.find(postId)) throw new Missing("Пост не найден")
  return repo.list(postId)
}

export async function create(postId: number, data: CommentInput) {
  if (!await posts.find(postId)) throw new Missing("Пост не найден")
  if (!await users.find(data.authorId)) throw new InvalidInput("Автор не найден")
  return repo.create(postId, data)
}

export async function update(id: number, data: Pick<CommentInput, "body">) {
  const item = await repo.update(id, data)
  if (!item) throw new Missing("Комментарий не найден")
  return item
}

export async function remove(id: number) {
  if (!await repo.remove(id)) throw new Missing("Комментарий не найден")
}
