"use server"
import { headers } from "next/headers"
import {
  createInvoice,
  createPaymentLink,
  getPaymentDetails,
  mapMidtransStatus,
  paymentLinkFromID,
} from "@/lib/midtrans"
import prisma from "@/lib/prisma"
import { Decimal } from "@prisma/client/runtime/client"
import { actionHandler } from "./actionHandler"
import { revalidatePath } from "next/cache"

export const createTransaction = actionHandler(
  async (
    userId: string,
    eventId: string,
    variant: string,
    quantity: number
  ) => {
    const DATE = new Date()
    const invoice = createInvoice(DATE)
    let payAmount = Decimal(0)

    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    })
    const event = await prisma.event.findUnique({
      where: {
        id: eventId,
      },
    })

    if (!event) {
      return { isError: true, message: "Event not found" }
    }
    if (!user) {
      return { isError: true, message: "User not found" }
    }

    await prisma.$transaction(
      async (tx) => {
        const transaction = await tx.transaction.create({
          data: {
            invoice,
            pay_amount: payAmount,
            user_id: userId,
          },
        })
        for (let i = 0; i < quantity; i++) {
          //Select and update
          const ticket = await tx.ticket.findFirst({
            where: {
              event_id: eventId,
              variant: variant,
              invoice: null,
            },
          })

          if (!ticket) {
            throw new Error("Ticket not available")
          }

          const updated = await tx.ticket.update({
            where: {
              id: ticket.id,
              invoice: null,
            },
            data: {
              user: { connect: { id: user.id } },
              transaction: { connect: { invoice } },
            },
          })
          payAmount
            ? (payAmount = payAmount.add(updated.price))
            : (payAmount = updated.price)
        }

        await tx.transaction.update({
          where: {
            invoice,
          },
          data: {
            pay_amount: payAmount,
          },
        })
      },
      { isolationLevel: "Serializable" }
    )
    console.log("GENERATE LINK", payAmount)
    //Create Link
    const headersList = await headers()
    const host = headersList.get("host")
    const protocol = headersList.get("x-forwarded-proto") ?? "http"
    const baseUrl = `${protocol}://${host}`
    const link = await createPaymentLink({
      callbacks: { finish: `${baseUrl}/my-tickets?inv=${invoice}` },
      transaction_details: {
        gross_amount: payAmount.toNumber(),
        order_id: invoice,
      },
      expiry: {
        start_time: DATE.toISOString(),
        duration: 15,
        unit: "minutes",
      },
      customer_details: {
        email: user.email,
        first_name: user.name,
        phone: "081234567890",
      },
      item_details: [
        {
          name: `${event.title}: ${variant} Ticket`,
          price: payAmount.dividedBy(quantity).toNumber(),
          quantity: quantity,
        },
      ],
    })

    return { isError: false, message: link.payment_url }
  }
)

export const transactionMidtransCheck = actionHandler(
  async (invoice: string) => {
    const payment = await getPaymentDetails(invoice)
    if (payment?.error_messages)
      throw new Error("[Midtrans]:" + payment.error_messages)
    const paymentLink = paymentLinkFromID(payment.payment_link_id)
    const isExpire = new Date(payment.expires_at) <= new Date()
    const tmpStatus: string | undefined = payment.purchases?.[0]?.payment_status
    const midtransStatus = tmpStatus
      ? tmpStatus
      : isExpire
        ? "expire"
        : undefined
    if (!midtransStatus) {
      return {
        isError: false,
        message: "Waiting for payment",
        data: {
          status: "wait_for_payment",
          invoice,
          paymentLink,
        },
      }
    }

    const status = mapMidtransStatus(midtransStatus)
    prisma.$transaction(
      async (tx) => {
        const transactionUpdate = await tx.transaction.updateMany({
          where: { invoice, status: { not: status } },
          data: {
            status,
            paid_at: status === "success" ? new Date() : null,
          },
        })

        if (!transactionUpdate.count) {
          return
        }

        if (status === "canceled") {
          await tx.ticket.updateMany({
            where: { transaction: { invoice } },
            data: {
              user_id: null,
              invoice: null,
            },
          })
        }
      },
      { isolationLevel: "Serializable" }
    )

    revalidatePath("/my-tickets", "page")
    revalidatePath("/dashboard", "page")
    return {
      isError: false,
      message: `
      Real STATUS : ${payment.purchases?.[0]?.payment_status}
      IsExpire    : ${isExpire}
      Final STATUS: ${status}
      `,
      data: { status, invoice, paymentLink },
    }
  }
)
