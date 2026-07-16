"use server"

import { checkAccess } from "@/lib/refreshToken"
import { actionHandler } from "./actionHandler"
import prisma from "@/lib/prisma"
import { getFormData } from "@/lib/utils"
import createEventSchema from "@/lib/schema/createEvent.schema"
import { Decimal } from "@prisma/client/runtime/client"

export const createEventAction = actionHandler(async (formData: FormData) => {
  const organizerId = await checkAccess("organizer")

  const ticketVariants = formData
    .getAll("ticketVariant")
    .map((value) => value.toString().trim())
  const ticketPrices = formData
    .getAll("ticketPrice")
    .map((value) => value.toString().trim())
  const ticketQuantities = formData
    .getAll("ticketQuantity")
    .map((value) => value.toString().trim())

  const parsedData = createEventSchema.parse({
    ...getFormData(formData),
    ticketVariants: ticketVariants.map((variant, index) => ({
      variant,
      price: ticketPrices[index] ?? "",
      quantity: ticketQuantities[index] ?? "",
    })),
  })

  const imageFile = formData.get("image")
  if (!(imageFile instanceof File) || imageFile.size === 0) {
    throw new Error("Event image is required")
  }

  const imageBuffer = await imageFile.arrayBuffer()

  const event = await prisma.$transaction(async (tx) => {
    const image = await tx.image.create({
      data: {
        file: Buffer.from(imageBuffer),
      },
    })

    const createdEvent = await tx.event.create({
      data: {
        title: parsedData.title,
        description: parsedData.description,
        location: parsedData.location,
        event_date: new Date(parsedData.eventDate),
        organizer_id: organizerId,
        image_id: image.id,
      },
    })

    const ticketsData = parsedData.ticketVariants.flatMap(
      ({ variant, price, quantity }) =>
        Array.from({ length: Number(quantity) }, () => ({
          event_id: createdEvent.id,
          variant,
          price: new Decimal(price),
        }))
    )

    await tx.ticket.createMany({
      data: ticketsData,
    })

    return createdEvent
  })

  return {
    isError: false,
    message: "Event created successfully",
    data: { eventId: event.id },
  }
})
