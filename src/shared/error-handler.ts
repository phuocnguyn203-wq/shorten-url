import type { NextFunction, Request, Response, } from "express";
import { NotFoundError } from "./errors.js";

export default function errorMiddleware(err: any, req: Request, res: Response, next: NextFunction) {
  if (err instanceof NotFoundError) {
      return res.status(404).json({ message: "not found" })
  }
  return res.status(500).json({ message: "internal error" })
}