import { getCurrentUser } from "@/actions/auth"
import prisma from "@/lib/prisma"
import { redirect } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle } from "lucide-react"
import TicketCard from "../_components/ticketCard"
import PurchaseComplete from "../_components/purchaseComplete"

type SerializableTicket = {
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

export default async function Page() {
  const user = await getCurrentUser()
  if (!user) return redirect("/login")

  const getMyTickets = async (status: "wait_for_payment" | "success") =>
    await prisma.ticket.findMany({
      where: {
        user_id: user.id,
        transaction: { status },
      },
      include: {
        event: {
          include: {
            image: true,
          },
        },
        transaction: true,
      },
      orderBy: {
        created_at: "desc",
      },
    })

  const serializeTicket = (ticket: any): SerializableTicket => ({
    id: ticket.id,
    variant: ticket.variant,
    price: Number(ticket.price),
    created_at: ticket.created_at.toISOString(),
    event: {
      id: ticket.event.id,
      title: ticket.event.title,
      event_date: ticket.event.event_date.toISOString(),
      location: ticket.event.location,
      image: { id: ticket.event.image.id },
    },
    transaction: ticket.transaction
      ? { invoice: ticket.transaction.invoice }
      : null,
  })

  const [notPaidTickets, paidTickets] = await Promise.all([
    getMyTickets("wait_for_payment"),
    getMyTickets("success"),
  ])

  const serializedNotPaidTickets = notPaidTickets.map(serializeTicket)
  const serializedPaidTickets = paidTickets.map(serializeTicket)

  return (
    <main className="container mx-auto px-4 py-10">
      <PurchaseComplete />
      <h1 className="mb-8 text-4xl font-bold">My Tickets</h1>

      {/* Unpaid Tickets Section */}
      <section className="mb-12">
        <div className="mb-6 flex items-center gap-2">
          <AlertCircle className="h-6 w-6 text-orange-500" />
          <h2 className="text-2xl font-semibold">Waiting for Payment</h2>
          <Badge variant="secondary">{serializedNotPaidTickets.length}</Badge>
        </div>

        {serializedNotPaidTickets.length === 0 ? (
          <Card className="p-8 text-center text-muted-foreground">
            No tickets waiting for payment
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {serializedNotPaidTickets.map((ticket) => (
              <TicketCard key={ticket.id} ticket={ticket} status="unpaid" />
            ))}
          </div>
        )}
      </section>

      {/* Paid Tickets Section */}
      <section>
        <div className="mb-6 flex items-center gap-2">
          <CheckCircle className="h-6 w-6 text-green-500" />
          <h2 className="text-2xl font-semibold">Confirmed Tickets</h2>
          <Badge variant="secondary">{serializedPaidTickets.length}</Badge>
        </div>

        {serializedPaidTickets.length === 0 ? (
          <Card className="p-8 text-center text-muted-foreground">
            No confirmed tickets yet
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {serializedPaidTickets.map((ticket) => (
              <TicketCard key={ticket.id} ticket={ticket} status="paid" />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
