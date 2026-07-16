"use server"

import { loginSchema } from "@/lib/schema"
import { actionHandler } from "./actionHandler"
import { getFormData } from "@/lib/utils"
import prisma from "@/lib/prisma"
import { compare, hash } from "@/lib/bcrypt"
import { createToken, verifyToken } from "@/lib/jwt"
import { cookies } from "next/headers"
import organizerRegisterSchema from "@/lib/schema/organizerRegister.schema"
import { organizer } from "@/lib/generated/prisma/client"
import { redirect } from "next/navigation"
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

export const organizerLoginAction = actionHandler(async (_data: FormData) => {
  const parsedData = loginSchema.parse(getFormData(_data))
  const org = await prisma.organizer.findUnique({
    where: { email: parsedData.email },
    select: { password: true, company_name: true, id: true, name: true },
  })

  console.log(org?.password)
  console.log(parsedData.password)
  if (!org) throw new Error("Invalid email")
  if (!(await compare(parsedData.password, org.password))) {
    throw new Error("Invalid email or password")
  }

  const { id, name, company_name } = org
  const accessToken = createToken(
    { id, name, company_name, email: parsedData.email },
    accessCookieOptions.maxAge
  )
  const refreshToken = createToken({ id }, refreshCookieOptions.maxAge)
  const cookie = await cookies()
  cookie.set("aauth0", accessToken, accessCookieOptions)
  cookie.set("rauth0", refreshToken, refreshCookieOptions)

  return { isError: false, message: "Success" }
})

export const organizerRegisterAction = actionHandler(
  async (_data: FormData) => {
    const { email, password, name, companyName } =
      organizerRegisterSchema.parse(getFormData(_data))

    await prisma.organizer.create({
      data: {
        name,
        email,
        company_name: companyName,
        password: await hash(password),
      },
      omit: { password: true, created_at: true },
    })

    return { isError: false, message: "Organizer regristration success" }
  }
)

export const organizerLogoutAction = actionHandler(async () => {
  const cookie = await cookies()
  cookie.delete("aauth0")
  cookie.delete("rauth0")
  return { isError: false, message: "Logged out successfully" }
})

export async function getCurrentOrganizer() {
  const cookie = await cookies()
  const aauth = cookie.get("aauth0")
  if (!aauth) return null
  const { decoded, expired, valid } = verifyToken(aauth.value)
  if (expired || !valid) return null
  const organizerOldData = decoded as organizer
  const organizer = await prisma.organizer.findUnique({
    where: { id: organizerOldData.id },
  })
  if (!organizer) return null
  return { ...organizerOldData } as organizer
}

export const organizerRefreshTokenAction = actionHandler(async () => {
  refreshCookie("organizer")
  return {
    isError: false,
    message: "Token refreshed",
  }
})
