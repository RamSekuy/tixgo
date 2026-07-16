"use server"

import { cookies } from "next/headers"
import loginSchema from "@/lib/schema/login.schema"
import { getFormData } from "@/lib/utils"
import prisma from "@/lib/prisma"
import { createToken, verifyToken } from "@/lib/jwt"
import { compare, hash } from "@/lib/bcrypt"
import { registerSchema } from "@/lib/schema"
import { actionHandler } from "./actionHandler"
import { redirect } from "next/navigation"
import { user } from "@/lib/generated/prisma/client"
import { refreshCookie } from "@/lib/refreshToken"

const accessCookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: false,
  maxAge: 15 * 60,
}
const refreshCookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: false,
  maxAge: 24 * 60 * 60,
}

export const loginAction = actionHandler(async (_data: FormData) => {
  const parsedData = loginSchema.parse(getFormData(_data))
  const user = await prisma.user.findUnique({
    select: {
      email: true,
      name: true,
      id: true,
      img_id: true,
      password: true,
    },
    where: {
      email: parsedData.email,
    },
  })
  if (!user) {
    return { isError: true, message: "Invalid email or password" }
  }
  const { email, name, id, img_id, password } = user
  if (!(await compare(parsedData.password, password))) {
    return { isError: true, message: "Invalid email or password" }
  }

  const accessToken = createToken(
    { id, name, email },
    accessCookieOptions.maxAge
  )
  const refreshToken = createToken({ id }, refreshCookieOptions.maxAge)
  const cookie = await cookies()
  cookie.set("aauth", accessToken, accessCookieOptions)
  cookie.set("rauth", refreshToken, refreshCookieOptions)

  return {
    isError: false,
    message: "Login successful",
    data: { email, name, id, img_id },
  }
})

export const registerAction = actionHandler(async (_data: FormData) => {
  const { email, password, name } = registerSchema.parse(getFormData(_data))
  await prisma.user.create({
    data: {
      name,
      email,
      password: await hash(password),
    },
  })
  return { isError: false, message: "User registered successfully" }
})

export const logoutAction = actionHandler(async () => {
  const cookie = await cookies()
  cookie.delete("aauth")
  cookie.delete("rauth")
  return { isError: false, message: "Logged out successfully" }
})

export async function getCurrentUser() {
  const cookie = await cookies()
  const aauth = cookie.get("aauth")
  if (!aauth) return null
  const { decoded, expired, valid } = verifyToken(aauth.value)
  if (expired || !valid) return null
  return decoded as user
}

export const refreshTokenAction = actionHandler(async () => {
  refreshCookie()
  return {
    isError: false,
    message: "Token refreshed",
  }
})
