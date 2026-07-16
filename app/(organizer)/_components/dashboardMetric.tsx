"use client"
import { CalendarDays, DollarSign, Ticket, TrendingUp } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ReactNode } from "react"

type Props = {
  getTotalEvent?: Promise<number | null>
  getSoldTicket?: Promise<number | null>
  getRevenue?: Promise<number | null>
}
type MaticCardProps = {
  title: string
  value?: string | number | null
  subtitle?: string
  icon: ReactNode
  accent: string
  iconBg: string
}

export default async function DashboardMetrics({
  getTotalEvent = new Promise((r) => r(null)),
  getSoldTicket = new Promise((r) => r(null)),
  getRevenue = new Promise((r) => r(null)),
}: Props) {
  const totalEvent = await getTotalEvent
  const soldTicket = await getSoldTicket
  const revenue = await getRevenue

  return (
    <div className="grid gap-6 md:grid-cols-4">
      <MetricCard
        title="Total Events"
        value={totalEvent}
        subtitle="Active events"
        icon={<CalendarDays className="h-5 w-5" />}
        accent="from-sky-500 to-cyan-400"
        iconBg="bg-sky-500/15 text-sky-200"
      />
      <MetricCard
        title="Ticket Sold"
        value={soldTicket}
        subtitle="All time"
        icon={<Ticket className="h-5 w-5" />}
        accent="from-emerald-500 to-teal-400"
        iconBg="bg-emerald-500/15 text-emerald-200"
      />
      <MetricCard
        title="Total Revenue"
        value={revenue}
        subtitle="Expected"
        icon={<DollarSign className="h-5 w-5" />}
        accent="from-amber-500 to-orange-500"
        iconBg="bg-amber-500/15 text-amber-200"
      />
      <MetricCard
        title="Avg. Revenue/Event"
        value={revenue && totalEvent ? Math.round(revenue / totalEvent) : null}
        subtitle="Per event"
        icon={<TrendingUp className="h-5 w-5" />}
        accent="from-fuchsia-500 to-violet-500"
        iconBg="bg-fuchsia-500/15 text-fuchsia-200"
      />
    </div>
  )
}

function formatMetricValue(value?: string | number | null) {
  if (value === null || value === undefined) return "..."
  if (typeof value === "number") return value.toLocaleString("en-US")
  return value
}

function MetricCard({
  accent,
  icon,
  iconBg,
  subtitle,
  title,
  value,
}: MaticCardProps) {
  return (
    <Card className="overflow-hidden border-0 bg-slate-950/95 shadow-2xl ring-1 shadow-slate-950/20 ring-white/10">
      <div className={`h-1 w-full bg-linear-to-r ${accent}`} />
      <CardContent className="space-y-6 px-6 py-6">
        <div className="flex items-start justify-between gap-4">
          <CardHeader className="p-0">
            <CardTitle className="text-sm font-semibold text-white">
              {title}
            </CardTitle>
            {subtitle ? (
              <CardDescription className="mt-1 text-xs tracking-[0.24em] text-slate-400 uppercase">
                {subtitle}
              </CardDescription>
            ) : null}
          </CardHeader>
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-2xl ${iconBg}`}
          >
            {icon}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-4xl font-semibold tracking-tight text-white">
            {formatMetricValue(value)}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
