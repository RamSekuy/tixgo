import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { createToken, verifyToken } from "./jwt"
import prisma from "./prisma"

const ENV = process.env["ENV"]

export const accessCookieOptions = {
  httpOnly: true,
  secure: ENV === "production",
  sameSite: "lax" as const,
  maxAge: 15 * 60,
}
export const refreshCookieOptions = {
  httpOnly: true,
  secure: ENV === "production",
  sameSite: "lax" as const,
  maxAge: 24 * 60 * 60,
}

const organizerCookieHandler = async (relog: () => void, _id: string) => {
  const organizer = await prisma.organizer.findUnique({
    where: { id: _id },
  })
  if (!organizer) return relog()
  const { id, company_name, email, name } = organizer
  const accessToken = createToken(
    { id, name, email, company_name },
    accessCookieOptions.maxAge
  )
  const refreshToken = createToken({ id }, refreshCookieOptions.maxAge)
  return { accessToken, refreshToken }
}

const userCookieHandler = async (relog: () => void, _id: string) => {
  const user = await prisma.user.findUnique({
    where: { id: _id },
  })
  if (!user) return relog()
  const { id, email, name } = user
  const accessToken = createToken(
    { id, name, email },
    accessCookieOptions.maxAge
  )
  const refreshToken = createToken({ id }, refreshCookieOptions.maxAge)
  return { accessToken, refreshToken }
}

type Role = "user" | "organizer"

export const refreshCookie = async (type: Role = "organizer") => {
  const cookie = await cookies()
  const isOrganizer = type == "organizer"
  const addon = isOrganizer ? 0 : ""
  const rauth = cookie.get("rauth" + addon)
  const relog = () => {
    cookie.delete("aauth" + addon)
    cookie.delete("rauth" + addon)
    redirect(isOrganizer ? "/login-organizer" : "/login")
  }

  if (!rauth) return relog()

  const { decoded, expired, valid } = verifyToken(rauth.value)
  if (expired || !valid) return relog()

  const data = decoded as { id: string }

  const tokens = isOrganizer
    ? await organizerCookieHandler(relog, data.id)
    : await userCookieHandler(relog, data.id)

  if (!tokens) return relog()

  cookie.set("aauth" + addon, tokens.accessToken, accessCookieOptions)
  cookie.set("rauth" + addon, tokens.refreshToken, refreshCookieOptions)
}

export const checkAccess = async (type: Role) => {
  const cookie = await cookies()
  const isOrganizer = type == "organizer"
  const addon = isOrganizer ? "0" : ""
  const access = cookie.get("aauth" + addon)
  const { decoded, expired, valid } = verifyToken(access?.value || "_")
  if (!valid || expired) throw new Error("No Access")
  const data = decoded as { id: string }
  return data.id
}
