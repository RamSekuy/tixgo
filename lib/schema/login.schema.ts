import { z } from "zod"

const loginSchema = z.object({
  email: z.email("Invalid email format"),
  password: z.coerce
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
})

export type TLoginSchema = z.infer<typeof loginSchema>

export default loginSchema
