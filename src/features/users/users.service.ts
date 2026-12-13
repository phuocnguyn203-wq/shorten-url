import * as userRepository from "./users.repository.js"
import argon2 from "argon2"
import jwt from "jsonwebtoken"
import { ConflictError, UnauthorizedError } from "../../shared/errors.js"

const secret = process.env.JWT_SECRET
if (!secret) {
  throw new Error("No JWT_SECRET in .env")
}

const jwtSecret: string = secret

export async function registerUser(email: string, password: string) {
  const existingEmail = await userRepository.findUserByEmail(email)
  if (existingEmail) { throw new ConflictError("Email is already used") }

  const hashedPassword = await argon2.hash(password)
  const user = await userRepository.createUser(email, hashedPassword)
  
  return { id: user.id, email: user.email }
}

export async function loginUser(email: string, password: string) {
  const user = await userRepository.findUserByEmail(email)
  if (!user || !(await argon2.verify(user.hashedPassword, password))) {
    throw new UnauthorizedError("Email or password is not correct")
  }

  return jwt.sign({ sub: String(user.id) }, jwtSecret, { expiresIn: "1h" })
}
