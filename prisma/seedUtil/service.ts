import prisma from "../../lib/prisma"

export default async function insertServices() {
  const data = await prisma.service.createMany({
    data: [
      {
        price_per_day: 3334,
        type: "Subscription",
      },
      {
        price_per_day: 50000,
        type: "EventPromotion",
      },
    ],
  })
  console.log(data)
  return data
}
