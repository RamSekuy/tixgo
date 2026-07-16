import prisma from "@/lib/prisma"
import { notFound } from "next/navigation"
import { CalendarDays, MapPin, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import AutoRefresh from "@/components/autoRefresh"
import CardTicket from "./_components/cardTicket"
export const revalidate = 10
export default async function EventPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const event = await prisma.event.findUnique({
    where: { id },

    include: {
      organizer: true,
      image: true,
      event_rating: {
        include: {
          user: true,
        },
      },
    },
  })

  if (!event) notFound()

  const ratingCount = event.event_rating.length

  const rating =
    ratingCount === 0
      ? 0
      : event.event_rating.reduce((a, b) => a + b.star, 0) / ratingCount

  return (
    <main className="container mx-auto px-4 py-10">
      {/* <AutoRefresh delay={revalidate} /> */}
      <div className="grid gap-10 lg:grid-cols-[380px_1fr]">
        {/* Poster */}

        <div className="mx-auto">
          <img
            src={`/image/${event.image.id}`}
            className="aspect-square rounded-2xl object-cover shadow-xl"
          />
        </div>

        {/* Info */}

        <Card className="my-auto flex h-full flex-col justify-center space-y-3 px-4 md:px-6">
          <Badge>Event</Badge>

          <h1 className="text-5xl font-bold">{event.title}</h1>

          <div className="flex flex-wrap gap-6 text-muted-foreground">
            <div className="flex items-center gap-2">
              <CalendarDays className="size-5" />

              {new Date(event.event_date).toLocaleDateString("id-ID", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="size-5" />

              {event.location}
            </div>
          </div>
          <div>
            <p className="font-semibold">
              {"Organized by : "}
              <span className="text-muted-foreground">
                {event.organizer.company_name}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Star className="size-5 fill-yellow-400 text-yellow-400" />

            <span className="font-semibold">{rating.toFixed(1)}</span>

            <span className="text-muted-foreground">
              ({ratingCount} reviews)
            </span>
          </div>
        </Card>
      </div>

      {/* Description */}

      <section className="mt-16 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <Card className="p-8">
          <h2 className="mb-5 text-2xl font-bold">About Event</h2>

          <div className="prose max-w-none whitespace-pre-wrap">
            {event.description}
          </div>
        </Card>

        <Tickets eventId={id} />
      </section>

      {/* Review */}
      {event.event_rating.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-3xl font-bold">Reviews</h2>

          <div className="space-y-4">
            {event.event_rating.map((review) => (
              <Card key={review.user_id} className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{review.user.name}</h3>

                  <div className="flex items-center gap-1">
                    {Array.from({
                      length: review.star,
                    }).map((_, i) => (
                      <Star
                        key={i}
                        className="size-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-3 text-muted-foreground">{review.comment}</p>
              </Card>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}

async function Tickets({ eventId }: { eventId: string }) {
  const tickets = (
    await prisma.ticket.groupBy({
      by: ["event_id", "variant", "price"],
      where: {
        event_id: eventId,
      },
      _count: {
        id: true,
        invoice: true,
      },
      orderBy: {
        price: "asc",
      },
    })
  ).map((ticket) => ({ ...ticket, price: ticket.price.toNumber() }))

  return (
    <Card className="h-fit border-2 p-8">
      <h2 className="mb-5 text-2xl font-bold">Tickets</h2>

      <div className="space-y-4">
        {tickets.map((ticket) => {
          const totalStock = ticket._count.id
          const soldStock = ticket._count.invoice
          const stockLeft = totalStock - soldStock

          return (
            <CardTicket
              key={`${ticket.variant}-${ticket.price}`}
              ticket={{ variant: ticket.variant, price: ticket.price }}
              stockLeft={stockLeft}
              eventId={eventId}
            />
          )
        })}
      </div>
    </Card>
  )
}
