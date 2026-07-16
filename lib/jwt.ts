import jwt from "jsonwebtoken"
import { JWT_KEY } from "./config"

const createToken = (payload: object, expiresMinutes: number) => {
  return jwt.sign(payload, JWT_KEY, { expiresIn: `${expiresMinutes}m` })
}

const verifyToken = (token: string) => {
  try {
    const decoded = jwt.verify(token, JWT_KEY)
    return { valid: true, expired: false, decoded }
  } catch (error: any) {
    return {
      valid: false,
      expired: error.message === "jwt expired",
      decoded: null,
    }
  }
}

export { createToken, verifyToken }
