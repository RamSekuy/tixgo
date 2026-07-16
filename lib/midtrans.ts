import {
  IMidtransCreatePaymentLinkOption,
  TMidtransPaymenLink,
  TMidtransPaymentDetail,
} from "@/models/midtrans.model"
import { transaction_status } from "./generated/prisma/enums"
const URL = "https://api.sandbox.midtrans.com"
const KEY = process.env.MIDTRANS_SERVER_KEY as string
const HEADER = {
  accept: "application/json",
  "content-type": "application/json",
  Authorization: `Basic ${Buffer.from(KEY).toString("base64")}`,
}

export const createInvoice = (date: Date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  const id = crypto.randomUUID().slice(0, 8)

  return `INV-${year}${month}${day}-${id}`
}

export const createPaymentLink = async (
  midtransOptions: IMidtransCreatePaymentLinkOption
) => {
  try {
    const endPoint = "/v1/payment-links"
    const response = await fetch(URL + endPoint, {
      method: "POST",
      body: JSON.stringify({ ...midtransOptions, usage_limit: 1 }),
      headers: HEADER,
    })
    return (await response.json()) as TMidtransPaymenLink
  } catch (e) {
    console.log(e)
    throw e
  }
}

export const getPaymentDetails = async (invoice: string) => {
  const endPoint = `/v1/payment-links/${invoice}`
  const response = await fetch(URL + endPoint, {
    method: "GET",
    headers: HEADER,
  })
  return (await response.json()) as TMidtransPaymentDetail & {
    error_messages?: string
    expires_at: Date
    payment_link_id: string
  }
}

export const paymentLinkFromID = (id: string) => {
  return URL + "/payment-links/" + id
}

export function mapMidtransStatus(midtransStatus: string): transaction_status {
  switch (midtransStatus.toLowerCase()) {
    case "settlement":
    case "capture":
      return "success"

    case "pending":
      return "wait_for_payment"

    case "cancel":
    case "expire":
    case "deny":
    case "failure":
      return "canceled"

    default:
      return "canceled"
  }
}
