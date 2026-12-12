import * as urlRepository from "./url.repository.js"
import { nanoid } from "nanoid"
import { NotFoundError } from "../../shared/errors.js"

export async function visitUrl(code: string) {
  const url = await urlRepository.findUrlByCode(code)
  if (url == null) { throw new NotFoundError("URL not found") }
  await urlRepository.incrementClick(url.id)
  return url.originalUrl
}

export async function shortenUrl(originalUrl: string) {
  const code = nanoid(8)
  const url = await urlRepository.createUrl(originalUrl, code)
  return url.code
}