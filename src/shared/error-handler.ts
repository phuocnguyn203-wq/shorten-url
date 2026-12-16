import type { NextFunction, Request, Response, } from "express";
import { ConflictError, NotFoundError, UnauthorizedError, } from "./errors.js";
import * as z from "zod"
export default function errorMiddleware(err: any, req: Request, res: Response, next: NextFunction) {
  if (err instanceof NotFoundError) {
    return res.status(404).json({ message: err.message })
  }
  if (err instanceof ConflictError) {
    return res.status(409).json({ message: err.message })
  }
  if (err instanceof UnauthorizedError) {
    return res.status(401).json({ message: err.message })
  }
  if (err instanceof z.ZodError) {
    return res.status(400).json(z.flattenError(err).fieldErrors)
  }
  req.log.error(err)
  return res.status(500).json({ message: "internal error" })
}