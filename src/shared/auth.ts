import type { NextFunction, Request, Response } from "express"
import { UnauthorizedError } from "./errors.js"
import jwt from "jsonwebtoken"


const secret = process.env.JWT_SECRET
if (!secret) {
  throw new Error("No JWT_SECRET in .env")
}
const jwtSecret = secret

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(" ")[1]
  if (typeof token !== "string") {
    throw new UnauthorizedError("Not valid token")
  }

  try {
    const payload = jwt.verify(token, jwtSecret)
    if (typeof payload === "string") {
      throw new UnauthorizedError("Not valid token")
    }
    res.locals.userId = Number(payload.sub)
    next()
  } catch {
    return res.status(401).json({ message: "Not valid token" })
  }
}