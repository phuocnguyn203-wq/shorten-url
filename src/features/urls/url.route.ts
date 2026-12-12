import { Router } from "express"
import * as urlController from "./url.controller.js"
const router = Router()

router.get("/:code", urlController.redirectToOriginalUrl)
router.post("/", urlController.createShortUrl)

export default router