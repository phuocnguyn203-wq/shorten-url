import type { Request, Response } from "express"
import * as userService from "./users.service.js"

export async function register(req: Request, res: Response) {
  const email = req.body?.email
  const password = req.body?.password

  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Bad request" })
  }

  const user = await userService.registerUser(email, password)
  return res.status(201).json(user)
}

export async function login(req: Request, res: Response) {
  const email = req.body?.email
  const password = req.body?.password
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Bad request" })
  }

  const token = await userService.loginUser(email, password)
  return res.status(200).json({ token })
}
