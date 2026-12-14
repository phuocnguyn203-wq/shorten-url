import type { Request, Response } from "express"
import * as userSchema from "./users.schema.js"
import * as userService from "./users.service.js"

export async function register(req: Request, res: Response) {
  const { email, password } = userSchema.RegisterUser.parse(req.body)

  const user = await userService.registerUser(email, password)
  return res.status(201).json(user)
}

export async function login(req: Request, res: Response) {
  const { email, password } = userSchema.LoginUser.parse(req.body)

  const token = await userService.loginUser(email, password)
  return res.status(200).json({ token })
}
