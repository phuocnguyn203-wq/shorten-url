import { prisma } from "../../shared/db-client.js"

export async function createUser(email: string, hashed_password: string) {
  return await prisma.user.create({
    data: {
      email: email,
      hashedPassword: hashed_password
    }
  })
}

export async function findUserByEmail(email: string) {
  return await prisma.user.findUnique({
    where: { email }
  })
}
