import express from "express"
import { handleError, notFound } from "./middleware/errors.ts"
import users from "./routes/users.routes.ts"
import posts from "./routes/posts.routes.ts"

const app = express()
const port = Number(process.env.PORT || 3001)

app.use(users)
app.use(posts)
app.use(notFound)
app.use(handleError)

app.listen(port, "127.0.0.1", () => console.log(`http://localhost:${port}`))
