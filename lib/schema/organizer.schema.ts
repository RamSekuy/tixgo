import { z } from "zod"

const organizerSchema = z.object({
  id: z.string().uuid("Invalid user ID"),
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email format"),
  companyName: z.string(),
  imageId: z.string().optional(),
  createdAt: z.date().optional(),
})

export type TorganizerSchema = z.infer<typeof organizerSchema>

export default organizerSchema
