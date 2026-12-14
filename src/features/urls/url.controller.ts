import type { Request, Response } from "express"
import * as urlService from "./url.service.js"
import * as urlSchema from "./url.schemas.js"
export async function createShortUrl(req: Request, res: Response) {
  const userId = res.locals.userId
  const { originalUrl } = urlSchema.OriginalUrl.parse(req.body)
  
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