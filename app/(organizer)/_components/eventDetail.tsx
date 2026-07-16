"use client"

import Link from "next/link"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarAngleAxis,
  PolarRadiusAxis,
  PolarGrid,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, MapPin, TrendingUp } from "lucide-react"

const COLORS = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6"]

type EventDetailProps = {
  isLoading?: boolean
  event: any
}

export default function EventDetail({
  isLoading = false,
  event,
}: EventDetailProps) {
  if (isLoading || !event) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 animate-pulse rounded bg-muted"></div>
          <div className="h-8 w-48 animate-pulse rounded bg-muted"></div>
        </div>
        <div className="grid gap-6 md:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-24 animate-pulse rounded bg-muted"></div>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded bg-muted"></div>
          ))}
        </div>
      </div>
    )
  }

  // Calculate statistics
  const totalTickets = event._count?.ticket || 0
  const totalRevenue = totalTickets * 100
  const totalRatings = event._count?.event_rating || 0
  const isUpcoming = new Date(event.event_date) > new Date()

  // Sample data for daily sales
  const dailySalesData = [
    { day: "Mon", sales: 12, revenue: 1200 },
    { day: "Tue", sales: 19, revenue: 1900 },
    { day: "Wed", sales: 25, revenue: 2500 },
    { day: "Thu", sales: 22, revenue: 2200 },
    { day: "Fri", sales: 29, revenue: 2900 },
    { day: "Sat", sales: 35, revenue: 3500 },
    { day: "Sun", sales: 18, revenue: 1800 },
  ]

  // Sample ticket variant distribution
  const ticketVariantsData = [
    { name: "Regular", value: 45 },
    { name: "VIP", value: 30 },
    { name: "Premium", value: 25 },
  ]

  // Sample rating distribution
  const ratingDistributionData = [
    { star: "5⭐", count: 25 },
    { star: "4⭐", count: 15 },
    { star: "3⭐", count: 8 },
    { star: "2⭐", count: 2 },
    { star: "1⭐", count: 0 },
  ]

  // Sample event performance metrics
  const performanceData = [
    { subject: "Reach", A: 65 },
    { subject: "Engagement", A: 59 },
    { subject: "Sales", A: 85 },
    { subject: "Satisfaction", A: 90 },
    { subject: "Growth", A: 72 },
  ]

  return (
    <div className="space-y-8">
      {/* Header with Back Button */}
      <div className="space-y-4">
        <Link
          href="/organizer/dashboard"
          className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        <div className="space-y-2">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">
                {event.title}
              </h1>
              <p className="text-muted-foreground">{event.description}</p>
            </div>
            <Badge
              variant={isUpcoming ? "default" : "secondary"}
              className="h-fit"
            >
              {isUpcoming ? "Upcoming" : "Past Event"}
            </Badge>
          </div>

          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>
                {new Date(event.event_date).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span>{event.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tickets Sold
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <div>
                <div className="text-3xl font-bold">{totalTickets}</div>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm font-semibold">+12%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${totalRevenue.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              ${totalTickets > 0 ? (totalRevenue / totalTickets).toFixed(2) : 0}
              /ticket
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Attendee Reviews
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalRatings}</div>
            <p className="text-xs text-muted-foreground">Average rating</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Conversion Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {totalTickets > 0 ? ((totalTickets / 100) * 100).toFixed(1) : 0}%
            </div>
            <p className="text-xs text-muted-foreground">Of registered</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Daily Sales Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Daily Sales Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailySalesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Bar
                    yAxisId="left"
                    dataKey="sales"
                    fill="#3b82f6"
                    name="Tickets Sold"
                  />
                  <Bar
                    yAxisId="right"
                    dataKey="revenue"
                    fill="#10b981"
                    name="Revenue ($)"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Ticket Variant Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Ticket Variants</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={ticketVariantsData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {ticketVariantsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rating Distribution & Performance */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Rating Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Rating Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={ratingDistributionData}
                  layout="vertical"
                  margin={{ left: 50 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="star" type="category" width={40} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#f59e0b" name="Count" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Performance Radar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Event Performance Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={performanceData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar
                    name="Performance"
                    dataKey="A"
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.6}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailySalesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip formatter={(value) => `$${value}`} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ fill: "#10b981", r: 5 }}
                  activeDot={{ r: 7 }}
                  name="Daily Revenue ($)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Event Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Event Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="flex justify-between border-b pb-3">
                <span className="text-muted-foreground">Event Title</span>
                <span className="font-semibold">{event.title}</span>
              </div>
              <div className="flex justify-between border-b pb-3">
                <span className="text-muted-foreground">Location</span>
                <span className="font-semibold">{event.location}</span>
              </div>
              <div className="flex justify-between border-b pb-3">
                <span className="text-muted-foreground">Event Date</span>
                <span className="font-semibold">
                  {new Date(event.event_date).toLocaleDateString("en-US")}
                </span>
              </div>
              <div className="flex justify-between border-b pb-3">
                <span className="text-muted-foreground">Total Tickets</span>
                <span className="font-semibold">{totalTickets}</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between border-b pb-3">
                <span className="text-muted-foreground">Total Revenue</span>
                <span className="font-semibold">
                  ${totalRevenue.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between border-b pb-3">
                <span className="text-muted-foreground">Avg. Ticket Price</span>
                <span className="font-semibold">
                  $
                  {totalTickets > 0
                    ? (totalRevenue / totalTickets).toFixed(2)
                    : 0}
                </span>
              </div>
              <div className="flex justify-between border-b pb-3">
                <span className="text-muted-foreground">Status</span>
                <Badge variant={isUpcoming ? "default" : "secondary"}>
                  {isUpcoming ? "Upcoming" : "Completed"}
                </Badge>
              </div>
              <div className="flex justify-between pb-3">
                <span className="text-muted-foreground">Created</span>
                <span className="font-semibold">
                  {new Date(event.created_at).toLocaleDateString("en-US")}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
