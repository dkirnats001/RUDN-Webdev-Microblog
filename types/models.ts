export type UserInput = { email: string; displayName: string }
export type PostInput = { title: string; body: string; authorId: number }
export type PostPatch = Partial<Pick<PostInput, "title" | "body">>
export type CommentInput = { body: string; authorId: number }
export type Feed = {
  authorId?: number
  q?: string
  sort: "new" | "old" | "title"
  limit: number
  page: number
}

export class InvalidInput extends Error {}
export class Missing extends Error {}
export class Conflict extends Error {}
