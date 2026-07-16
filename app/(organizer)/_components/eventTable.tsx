export type EventTableRow = {
  id: string
  title: string
  location: string
  date: string
  created: string
  soldTickets: number
  revenue: number
}

type EventTableProps = {
  events?: Promise<EventTableRow[]>
}

export default async function EventTable({ events }: EventTableProps) {
  return (
    <section className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 shadow-2xl shadow-slate-950/20">
      <div className="flex flex-col gap-1 border-b border-white/10 bg-slate-900/80 px-6 py-5">
        <p className="text-xs tracking-[0.28em] text-slate-400 uppercase">
          Event performance
        </p>
        <h2 className="text-2xl font-semibold text-white">Latest events</h2>
        <p className="text-sm text-slate-400">
          Overview of upcoming events, ticket sales, and revenue.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-0 text-left text-sm text-white/90">
          <thead className="bg-slate-950/95 text-slate-400">
            <tr>
              <th className="px-6 py-4 font-medium">Event</th>
              <th className="px-6 py-4 font-medium">Location</th>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium">Sold</th>
              <th className="px-6 py-4 font-medium">Revenue</th>
              <th className="px-6 py-4 font-medium">Created</th>
            </tr>
          </thead>
          {events ? <Body events={events} /> : <Skeleton />}
        </table>
      </div>
    </section>
  )
}

async function Body({ events }: { events: Promise<EventTableRow[]> }) {
  const rows = await events
  return (
    <tbody className="divide-y divide-white/5 bg-slate-900/40">
      {rows.length ? (
        rows.map((row) => (
          <tr
            key={row.id}
            className="transition-colors duration-300 hover:bg-white/5"
          >
            <td className="px-6 py-4 font-semibold text-white">{row.title}</td>
            <td className="px-6 py-4 text-slate-300">{row.location}</td>
            <td className="px-6 py-4 text-slate-300">{row.date}</td>
            <td className="px-6 py-4 text-slate-300">{row.soldTickets}</td>
            <td className="px-6 py-4 text-emerald-300">
              $
              {row.revenue.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </td>
            <td className="px-6 py-4 text-slate-400">{row.created}</td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
            You have no events yet.
          </td>
        </tr>
      )}
    </tbody>
  )
}

function Skeleton() {
  return (
    <tbody className="h-20 animate-pulse bg-slate-500">
      <tr>{new Array(6).fill(<td />)}</tr>
    </tbody>
  )
}
