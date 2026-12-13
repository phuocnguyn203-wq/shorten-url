import type { Request, Response } from "express"
import * as urlService from "./url.service.js"

function isHttpUrl(value: string) {
  try {
    const url = new URL(value)
    return ["http:", "https:"].includes(url.protocol)
  } catch {
    return false
  }
}

export async function createShortUrl(req: Request, res: Response) {
  const userId = res.locals.userId
  const originalUrl = req.body?.originalUrl
  
  if (typeof originalUrl !== "string" || !isHttpUrl(originalUrl)) {
    return res.status(400).json({ message: "URL not valid" })
  }
  const code = await urlService.shortenUrl(originalUrl, userId)
  return res.status(201).json({ code })
}

export async function redirectToOriginalUrl(req: Request<{ code: string }>, res: Response) {
  const code = req.params.code
  const originalUrl = await urlService.visitUrl(code)
  return res.redirect(originalUrl)
}

export async function getAllUrlsOfUser(req: Request, res: Response) {
  const userId = res.locals.userId
  const urls = await urlService.getAllUrlsOfUser(userId)

  return res.status(200).json({ urls })
}