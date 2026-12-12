import { prisma } from "../../shared/db-client.js"

export async function findUrlByCode(code: string) {
  return await prisma.url.findUnique({ where: { code }})
}

export async function incrementClick(id: number) {
  return await prisma.url.update({
    where: { id },
    data: { click: { increment: 1 } }
  })
}

export async function createUrl(originalUrl: string, code: string) {
  return await prisma.url.create({
    data: { originalUrl, code }
  })
}