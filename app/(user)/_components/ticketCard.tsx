"use client"

import { transactionMidtransCheck } from "@/actions/transaction"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import actionToast from "@/lib/toast"
import { CalendarDays, MapPin, Ticket } from "lucide-react"

type TicketCardProps = {
  ticket: {
    id: string
    variant: string
    price: number
    created_at: string
    event: {
      id: string
      title: string
      event_date: string
      location: string
      image: { id: string }
    }
    transaction: { invoice: string } | null
  }
  status: "paid" | "unpaid"
}

export default function TicketCard({ ticket, status }: TicketCardProps) {
  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const statusColors = {
    paid: "bg-green-100 text-green-800",
    unpaid: "bg-orange-100 text-orange-800",
  }

  const statusLabels = {
    paid: "Confirmed",
    unpaid: "Pending Payment",
  }

  return (
    <Card className="group relative overflow-hidden border-2 transition-shadow hover:border-white hover:shadow-lg">
      {/* Event Image */}
      <div className="aspect-video overflow-hidden bg-gray-200">
        <img
          src={`/image/${ticket.event.image.id}`}
          alt={ticket.event.title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Ticket Content */}
      <div className="p-4">
        {/* Event Title */}
        <h3 className="mb-2 line-clamp-2 text-lg font-bold">
          {ticket.event.title}
        </h3>

        {/* Status Badge */}
        <div className="mb-4">
          <Badge className={statusColors[status]}>{statusLabels[status]}</Badge>
        </div>

        {/* Event Details */}
        <div className="mb-4 space-y-2 text-sm text-muted-foreground">
          <div className="flex items-start gap-2">
            <CalendarDays className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{formatDate(ticket.event.event_date)}</span>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{ticket.event.location}</span>
          </div>
        </div>

        {/* Ticket Details */}
        <div className="border-t pt-4">
          <div className="mb-3 flex items-center gap-2">
            <Ticket className="h-4 w-4 text-primary" />
            <span className="font-semibold">{ticket.variant}</span>
          </div>

          <div className="mb-3 flex justify-between">
            <span className="text-sm text-muted-foreground">Price:</span>
            <span className="font-bold text-primary">
              Rp {Number(ticket.price).toLocaleString("id-ID")}
            </span>
          </div>

          {ticket.transaction && (
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Invoice:</span>
                <span className="font-mono">{ticket.transaction.invoice}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Purchased:</span>
                <span>
                  {new Date(ticket.created_at).toLocaleDateString("id-ID")}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {status == "unpaid" && (
        <div
          onClick={() => {
            actionToast(
              transactionMidtransCheck(ticket.transaction?.invoice ?? ""),
              ({ status, paymentLink }) => {
                if (status == "wait_for_payment") window.open(paymentLink)
              }
            )
          }}
          className="absolute top-0 right-0 bottom-0 left-0 z-10 flex items-center justify-center bg-black text-center text-xl underline underline-offset-4 opacity-0 transition-opacity group-hover:cursor-pointer group-hover:opacity-90"
        >
          Click to Pay
        </div>
      )}
    </Card>
  )
}
