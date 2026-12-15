import express from "express"
import urlRouter from "./features/urls/url.route.js"
import userRouter from "./features/users/users.route.js"
import errorMiddleware from "./shared/error-handler.js"

export default function createApp() {
  const app = express()
  app.use(express.json())
  app.use(express.static("public")) // phải đứng trước urlRouter, vì "/:code" bắt mọi đường dẫn
  app.use(urlRouter)
  app.use("/users", userRouter)
  app.use(errorMiddleware)
  return app
}