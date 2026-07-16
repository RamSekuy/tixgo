import { z } from "zod"

const organizerRegisterSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters")
    .max(255, "Name must be less than 255 characters"),
  companyName: z
    .string()
    .min(1, "Company Name must be at least 2 characters")
    .max(255, "Name must be less than 255 characters"),
  email: z.email("Invalid email format").trim(),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
})

export type TRegisterSchema = z.infer<typeof organizerRegisterSchema>

export default organizerRegisterSchema
