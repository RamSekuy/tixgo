import { Decimal } from "@prisma/client/runtime/client"
import { createInvoice } from "../../lib/midtrans"
import prisma from "../../lib/prisma"
const insertTransaction = async (
  userId: string,
  eventId: string,
  variant: "STANDARD" | "VIP"
) => {
  await prisma.$transaction(async (tx) => {
    const tickets = await tx.ticket.findMany({
      take: 10,
      where: {
        variant,
        event_id: eventId,
        OR: [{ transaction: null }, { transaction: { status: "canceled" } }],
      },
    })
    const updateTicket = tickets.map(
      async ({ id }) =>
        await tx.ticket.update({
          where: { id },
          data: { user: { connect: { id: userId } } },
        })
    )

    await Promise.all(updateTicket)

    const result = await tx.transaction.create({
      data: {
        invoice: createInvoice(new Date()),
        user: { connect: { id: userId } },
        pay_amount: tickets.reduce(
          (sum, ticket) => sum.add(ticket.price),
          new Decimal(0)
        ),
        status: "success",
        paid_at: new Date(),
        tickets: {
          connect: tickets.map(({ id }) => ({ id, user_id: userId })),
        },
      },
    })

    console.log(`Created Transaction (${userId}): `, result.invoice)
  })
}

export default insertTransaction
