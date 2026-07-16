import { createToken, verifyToken } from "@/lib/jwt"
import prisma from "@/lib/prisma"
import { accessCookieOptions, refreshCookieOptions } from "@/lib/refreshToken"
import { RequestCookie } from "next/dist/compiled/@edge-runtime/cookies"
import { NextRequest, NextResponse } from "next/server"

export default async function proxy(_req: NextRequest) {
  const cookie = _req.cookies
  const rauth0 = cookie.get("rauth0")
  const aauth0 = cookie.get("aauth0")
  const rauth = cookie.get("rauth")
  const aauth = cookie.get("aauth")

  const updateTokens = async (
    _token: RequestCookie,
    type: "user" | "organizer"
  ) => {
    const url = type == "organizer" ? "/login-organizer" : "/login"
    const redirect = NextResponse.redirect(new URL(url, _req.url))

    const { decoded, expired, valid } = await verifyToken(_token.value)
    if (expired || !valid) {
      redirect.cookies.delete(_token.name)
      return redirect
    }
    const { id } = decoded as { id: string }
    let data
    if (type == "user") {
      data = await prisma.user.findUnique({
        where: { id },
        omit: { password: true, created_at: true },
      })
    } else {
      data = await prisma.organizer.findUnique({
        where: { id },
        omit: { password: true, created_at: true },
      })
    }

    if (!data) {
      redirect.cookies.delete(_token.name)
      return redirect
    }

    const newAccess = createToken(data, accessCookieOptions.maxAge)
    const newRefresh = createToken(data, refreshCookieOptions.maxAge)

    const response = NextResponse.next()
    response.cookies.set(_token.name, newRefresh, refreshCookieOptions)
    response.cookies.set(
      "a" + _token.name.slice(1),
      newAccess,
      accessCookieOptions
    )
    return response
  }

  const path = _req.nextUrl.pathname
  const userProtectedRoutes = ["/my-tickets", "/events/"]
  const isProtected = userProtectedRoutes.some((route) => {
    return path.startsWith(route)
  })

  if (rauth && !aauth && isProtected) return await updateTokens(rauth, "user")
  if (rauth0 && !aauth0 && path.startsWith("/dashboard"))
    return await updateTokens(rauth0, "organizer")

  return NextResponse.next()
}

export const config = {
  matcher: ["/", "/my-tickets", "/events/:path*", "/dashboard/:path*"],
}
