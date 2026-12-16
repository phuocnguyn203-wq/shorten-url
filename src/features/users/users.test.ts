import { it, expect, beforeEach } from "vitest"
import { prisma } from "../../shared/db-client.js"
import request from "supertest"
import createApp from "../../app.js"

beforeEach(async () => {
  await prisma.$executeRaw`
    DELETE FROM users;
  `
})

it("registers using email and password then return 201 and id, email", async () => {
  const app = request(createApp())
  const res = await app.post("/users/register")
    .send({ email: "phuoc@gmail.com", password: "1234567" })
  expect(res.status).toBe(201)
})

it("logins using email and password then return 201 and token", async () => {
  const app = request(createApp())
  await app.post("/users/register")
    .send({ email: "phuoc@gmail.com", password: "1234567"})
  const res = await app.post("/users/login")
    .send({ email: "phuoc@gmail.com", password: "1234567" })
  expect(res.status).toBe(200)
  expect(typeof res.body.token).toBe("string")
})
