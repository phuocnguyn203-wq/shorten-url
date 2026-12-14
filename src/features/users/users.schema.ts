import * as z from "zod"

const RegisterUser = z.object({
  email: z.email(),
  password: z.string().min(7).max(128)
})

const LoginUser = z.object({
  email: z.email(),
  password: z.string().min(1).max(128)
})

export {
  RegisterUser,
  LoginUser
}