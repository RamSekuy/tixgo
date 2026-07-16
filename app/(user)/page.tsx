import prisma from "@/lib/prisma"
import { CalendarDays, MapPin, Star } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

type Props = {
  searchParams?: Promise<{
    title?: string
  }>
}

export default async function HomePage({ searchParams }: Props) {
  const title = (await searchParams)?.title || undefined
  return (
    <>
      {!title ? <Hero /> : null}
      <Feutured />
      <Events type="Upcomming" search={title} />
      <Events type="Ended" search={title} />
    </>
  )
}

function Hero() {
  return (
    <section className="rounded-3xl bg-linear-to-r from-primary to-primary/80 p-12 text-primary-foreground">
      <Badge className="mb-4 bg-white/20 hover:bg-white/20">
        Discover Events
      </Badge>

      <h1 className="max-w-3xl text-5xl leading-tight font-bold">
        Discover Amazing Events Around You
      </h1>

      <p className="mt-4 max-w-2xl text-lg opacity-90">
        Concerts, seminars, workshops, exhibitions, sports, and festivals.
      </p>
    </section>
  )
}

async function Feutured() {
  const featured = await prisma.event_promotion.findMany({
    where: {
      transaction: {
        status: "success",
      },
      duration: {
        gt: 0,
      },
    },
    include: {
      event: {
        include: {
          image: true,
        },
      },
    },
    take: 3,
  })

  return (
    <>
      {featured.length > 0 && (
        <section className="space-y-5">
          <h2 className="text-3xl font-bold">Featured Events</h2>

          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((item) => (
              <Link href={`/events/${item.event.id}`} key={item.id}>
                <Card className="overflow-hidden transition hover:-translate-y-1 hover:shadow-xl">
                  <img
                    src={`/image/${item.event.image.id}`}
                    className="aspect-square w-full object-cover"
                  />

                  <CardContent className="space-y-3 p-5">
                    <Badge>Feutured</Badge>

                    <h3 className="line-clamp-2 text-xl font-semibold">
                      {item.event.title}
                    </h3>

                    <div className="text-sm text-muted-foreground">
                      {item.event.location}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  )
}

async function Events({
  type = "Upcomming",
  search,
}: {
  type: "Upcomming" | "Ended"
  search?: string
}) {
  const events = await prisma.event.findMany({
    include: {
      image: true,

      organizer: {
        select: {
          company_name: true,
        },
      },

      ticket: {
        orderBy: {
          price: "asc",
        },
        take: 1,
      },

      event_rating: {
        select: {
          star: true,
        },
      },
    },
    where: {
      event_date:
        type == "Upcomming" ? { gt: new Date() } : { lte: new Date() },
      title: { contains: search || undefined },
    },
    orderBy: {
      event_date: "asc",
    },
  })
  return (
    <>
      <section className="space-y-5">
        <h2 className="text-3xl font-bold">{type} Events</h2>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {events.length < 1 ? (
            <div className="text-center text-muted-foreground">
              No Event Avaliable
            </div>
          ) : (
            events.map((event) => {
              const ratingCount = event.event_rating.length

              const rating =
                ratingCount === 0
                  ? 0
                  : event.event_rating.reduce((a, b) => a + b.star, 0) /
                    ratingCount

              return (
                <Link href={`/events/${event.id}`} key={event.id}>
                  <Card className="group overflow-hidden border-2 bg-transparent px-2 hover:border-primary">
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src={`/image/${event.image.id}`}
                        className="aspect-square w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>

                    <CardContent className="space-y-2 px-1 pt-4">
                      <h3 className="line-clamp-2 leading-snug font-semibold">
                        {event.title}
                      </h3>

                      <div className="text-sm text-muted-foreground">
                        {event.organizer.company_name}
                      </div>

                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <CalendarDays className="size-4" />
                        {new Date(event.event_date).toLocaleDateString(
                          "id-ID",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </div>

                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="size-4" />
                        <span className="truncate">{event.location}</span>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="size-4 fill-yellow-400 text-yellow-400" />

                          <span>{rating.toFixed(1)}</span>

                          <span className="text-muted-foreground">
                            ({ratingCount})
                          </span>
                        </div>

                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">From</p>

                          <p className="font-semibold text-primary">
                            {event.ticket.length
                              ? `Rp ${Number(
                                  event.ticket[0].price
                                ).toLocaleString("id-ID")}`
                              : "-"}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })
          )}
        </div>
      </section>
    </>
  )
}
