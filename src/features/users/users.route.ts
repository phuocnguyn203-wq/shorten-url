import { Router } from "express";
import * as userController from "./users.controller.js"
import { rateLimit } from "express-rate-limit"

const authLimiter = rateLimit({ windowMs: 60_000, limit: 5, message: { message: "Bạn đăng nhập/ đăng ký quá nhiều, thử lại sau 1 phút" } })
const router = Router()

router.post("/register", authLimiter, userController.register)
router.post("/login", authLimiter, userController.login)

export default router