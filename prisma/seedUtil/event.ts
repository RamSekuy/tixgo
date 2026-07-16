import prisma from "../../lib/prisma"
import { readImages, createImage } from "./image.util"
import { randomParagraph } from "./randomParagraph.util"

export default async function insertEvent(organizerId: string) {
  const productImgs = await readImages("./prisma/img/events")
  const result = []
  const tickets = [
    {
      price: 100000,
      variant: "STANDARD",
    },
    {
      price: 200000,
      variant: "VIP",
    },
  ]

  for (let i = 0; i < productImgs.length; i++) {
    const img = productImgs[i]

    const image = await createImage(img.full)
    let event_date
    switch (i) {
      case 0:
        event_date = new Date("2026-04-14")
        break
      case 1:
        event_date = new Date("2045-01-01")
        break
      default:
        event_date = new Date()
        event_date.setFullYear(event_date.getFullYear() + 1)
        break
    }

    const data = await prisma.event.create({
      data: {
        title: `Sample Event ${i + 1}`,
        location: `Sample Location ${i + 1}`,
        event_date,
        description: randomParagraph(),
        organizer: { connect: { id: organizerId } },
        image: { connect: { id: image.id } },
        ticket: {
          createMany: {
            data: [
              ...new Array(100).fill(tickets[0], 0, 100),
              ...new Array(100).fill(tickets[1], 0, 100),
            ],
          },
        },
      },
    })
    result.push(data)
    console.log("event", i + 1, "created")
  }
  return result
}
