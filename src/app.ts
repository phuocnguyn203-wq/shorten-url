import express from "express"

export default function createApp() {
  const app = express()
  // middlewares, routes ...

  return app
}