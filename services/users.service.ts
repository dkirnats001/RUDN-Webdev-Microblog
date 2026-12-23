import * as repo from "../repositories/users.repository.ts"
import { Missing, Conflict, type UserInput } from "../types/models.ts"

async function checkEmail<T>(operation: Promise<T>) {
  try {
    return await operation
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "23505") {
      throw new Conflict("Email уже занят")
    }
    throw error
  }
}

export async function list() {
  return repo.list()
}

export async function get(id: number) {
  const item = await repo.find(id)
  if (!item) throw new Missing("Пользователь не найден")
  return item
}

export async function create(data: UserInput) {
  return checkEmail(repo.create(data))
}

export async function update(id: number, data: Partial<UserInput>) {
  const item = await checkEmail(repo.update(id, data))
  if (!item) throw new Missing("Пользователь не найден")
  return item
}

export async function remove(id: number) {
  if (!await repo.remove(id)) throw new Missing("Пользователь не найден")
}
