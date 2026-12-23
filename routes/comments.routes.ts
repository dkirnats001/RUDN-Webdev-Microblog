import { Router, json } from "express"
import * as controller from "../controllers/comments.controller.ts"
import { checkId } from "../controllers/params.ts"
import { validate, stringField, authorId } from "../middleware/body.ts"

const router = Router()
const fields = { body: stringField("body", 1000) }

router.get("/posts/:postId/comments", checkId, controller.list)
router.post("/posts/:postId/comments", checkId, json(), validate({ ...fields, authorId }), controller.create)
router.patch("/comments/:id", checkId, json(), validate(fields), controller.update)
router.delete("/comments/:id", checkId, controller.remove)

export default router
