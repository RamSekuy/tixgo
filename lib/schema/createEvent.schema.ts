import { z } from "zod"

const ticketVariantSchema = z.object({
  variant: z.string().min(1, "Ticket variant is required"),
  price: z
    .string()
    .refine((value) => !Number.isNaN(Number(value)) && Number(value) > 0, {
      message: "Ticket price must be a positive number",
    }),
  quantity: z
    .string()
    .refine((value) => Number.isInteger(Number(value)) && Number(value) > 0, {
      message: "Ticket quantity must be a positive integer",
    }),
})

const createEventSchema = z.object({
  title: z.string().min(3, "Title is required"),
  description: z.string().min(10, "Description is required"),
  location: z.string().min(3, "Location is required"),
  eventDate: z
    .string()
    .refine(
      (value) => !Number.isNaN(Date.parse(value)),
      "Event date is invalid"
    ),
  ticketVariants: z
    .array(ticketVariantSchema)
    .min(1, "At least one ticket variant is required"),
})

export type TCreateEventSchema = z.infer<typeof createEventSchema>
export default createEventSchema
