import { Router } from "express"
import { authMiddleware } from "../../shared/auth.js"
import * as urlController from "./url.controller.js"
import { rateLimit } from "express-rate-limit"

const shortLimiter = rateLimit({ windowMs: 3_600_000, limit: 10, message: { message: "Bạn tạo quá nhiều link, thử lại sau 1 giờ" } })
const router = Router()

router.get("/:code", urlController.redirectToOriginalUrl)
router.post("/", shortLimiter, authMiddleware, urlController.createShortUrl)
router.get("/me/urls", authMiddleware, urlController.getAllUrlsOfUser)

export default router