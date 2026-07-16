import { z } from "zod"

const userSchema = z.object({
  id: z.string().uuid("Invalid user ID"),
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email format"),
  imageId: z.string().optional(),
  createdAt: z.date().optional(),
})

export type TUserSchema = z.infer<typeof userSchema>

export default userSchema
