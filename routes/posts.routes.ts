import { Router, json } from "express"
import * as controller from "../controllers/posts.controller.ts"
import { checkId } from "../controllers/params.ts"
import { validate, stringField, authorId } from "../middleware/body.ts"

const router = Router()
const fields = { title: stringField("title", 100), body: stringField("body", 5000) }

router.get("/posts", controller.list)
router.get("/posts/:id", checkId, controller.get)
router.post("/posts", json(), validate({ ...fields, authorId }), controller.create)
router.patch("/posts/:id", checkId, json(), validate(fields, true), controller.update)
router.delete("/posts/:id", checkId, controller.remove)

export default router
