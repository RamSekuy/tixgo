import { getCurrentOrganizer } from "@/actions/authOrganizer"
import prisma from "@/lib/prisma"
import { Suspense } from "react"
import Link from "next/link"
import DashboardMetrics from "../_components/dashboardMetric"
import EventTable from "../_components/eventTable"
import { Button } from "@/components/ui/button"
import { Decimal } from "@prisma/client/runtime/client"
import { TicketPlus } from "lucide-react"

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

export const dynamic = "force-dynamic"
export default async function Page() {
  const organizer = await getCurrentOrganizer()
  if (!organizer) return null

  const sleep = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms))

  const events = (async () => {
    await sleep(3000)

    return prisma.event.findMany({
      where: { organizer_id: organizer.id },
      orderBy: { event_date: "asc" },
      select: {
        id: true,
        title: true,
        location: true,
        event_date: true,
        created_at: true,
        ticket: {
          select: {
            price: true,
            transaction: {
              select: {
                status: true,
                paid_at: true,
              },
            },
          },
        },
      },
    })
  })()

  const getSoldTicket = async () =>
    (await events).flatMap((event) =>
      event.ticket.filter((t) => t.transaction?.status == "success")
    )

  const getRevenue = getSoldTicket().then((e) => {
    const total = e.reduce((sum, n) => sum.add(n.price), new Decimal(0))
    return total.toNumber()
  })

  const tableData = events.then((events) =>
    events.map((event) => {
      const soldTickets = event.ticket.filter(
        (ticket) => ticket.transaction?.status === "success"
      ).length

      const revenue = event.ticket
        .filter((ticket) => ticket.transaction?.status === "success")
        .reduce((sum, ticket) => sum + Number(ticket.price), 0)

      return {
        id: event.id,
        title: event.title,
        location: event.location,
        date: dateFormatter.format(new Date(event.event_date)),
        created: dateFormatter.format(new Date(event.created_at)),
        soldTickets,
        revenue,
      }
    })
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex gap-6 xl:flex-row xl:items-center xl:justify-between">
        <div className="w-full space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back{organizer?.name ? `, ${organizer.name}` : ""}! Here's
            your event analytics overview.
          </p>
        </div>
        <Link
          href="/create-event"
          className="flex items-center justify-center p-0"
        >
          <div className="group animate-all flex h-12 w-12 flex-col items-center justify-center rounded-full border-2 border-white p-0 hover:scale-110 hover:bg-slate-500">
            <TicketPlus className="animate-all m-0 group-hover:scale-120 group-hover:text-black" />
          </div>
        </Link>
      </div>
      <Suspense fallback={<DashboardMetrics />}>
        <DashboardMetrics
          getRevenue={getRevenue}
          getTotalEvent={events.then((e) => e.length)}
          getSoldTicket={getSoldTicket().then((e) => e.length)}
        />
      </Suspense>
      <Suspense fallback={<EventTable />}>
        <EventTable events={tableData} />
      </Suspense>
    </div>
  )
}
