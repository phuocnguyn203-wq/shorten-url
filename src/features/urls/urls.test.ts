import { expect, it, beforeEach, beforeAll } from "vitest"
import request from "supertest"
import { prisma } from "../../shared/db-client.js"
import createApp from "../../app.js"

beforeEach(async () => {
  await prisma.$executeRaw`
    DELETE FROM urls;
  `
})
let token: string
const app = createApp()
beforeAll(async () => {
  const user = { email: "url-test@test.dev", password: "secret123" }
  await request(app).post("/users/register").send(user)
  const res = await request(app).post("/users/login").send(user)
  token = res.body.token
})

it("creates a short link", async () => {
  const res = await request(app)
    .post("/").send({ originalUrl: "https://youtube.com" })
    .set("Authorization", `Bearer ${token}`)
  expect(res.status).toBe(201)
  expect(res.body.code).toEqual(expect.any(String))
})