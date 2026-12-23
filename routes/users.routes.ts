import { Router, json } from "express"
import * as controller from "../controllers/users.controller.ts"
import { checkId } from "../controllers/params.ts"
import { validate, stringField, email } from "../middleware/body.ts"

const router = Router()
const fields = { email, displayName: stringField("displayName", 50) }

router.get("/users", controller.list)
router.get("/users/:id", checkId, controller.get)
router.post("/users", json(), validate(fields), controller.create)
router.patch("/users/:id", checkId, json(), validate(fields, true), controller.update)
router.delete("/users/:id", checkId, controller.remove)

export default router
