import { Router } from "express"
import { authMiddleware } from "../../shared/auth.js"
import * as urlController from "./url.controller.js"
const router = Router()

router.get("/:code", urlController.redirectToOriginalUrl)
router.post("/", authMiddleware, urlController.createShortUrl)
router.get("/me/urls", authMiddleware, urlController.getAllUrlsOfUser)

export default router