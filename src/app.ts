import express from "express"
import urlRouter from "./features/urls/url.route.js"
import userRouter from "./features/users/users.route.js"
import errorMiddleware from "./shared/error-handler.js"

import helmet from "helmet"

export default function createApp() {
  const app = express()
  app.use(helmet())
  app.use(express.json())
  app.use(express.static("public")) // phải đứng trước urlRouter, vì "/:code" bắt mọi đường dẫn
  app.set("trust proxy", 1)
  app.use(urlRouter)
  app.use("/users", userRouter)
  app.use(errorMiddleware)
  return app
}