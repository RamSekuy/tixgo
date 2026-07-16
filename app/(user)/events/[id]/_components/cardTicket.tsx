"use client"
import { createTransaction } from "@/actions/transaction"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useDrawer } from "@/context/drawerContext"
import { useUser } from "@/context/userContext"
import { Loader, Minus, Plus } from "lucide-react"
import { useRouter } from "next/navigation"
import React from "react"
import { toast } from "sonner"
type Props = {
  eventId: string
  ticket: { variant: string; price: number }
  stockLeft: number
}
export default function CardTicket({ eventId, ticket, stockLeft }: Props) {
  const { user } = useUser()
  const { openDrawer } = useDrawer()
  const handleSelectTicket = () => {
    if (!user)
      return toast.warning("Login dulu cuy", {
        style: {
          background: "red",
          color: "white",
          fontSize: 14,
        },
      })
    openDrawer({
      title: `Select ${ticket.variant} Ticket`,
      description: `Complete details for ${ticket.variant} ticket selection`,
      content: (
        <BuyForm eventId={eventId} ticket={ticket} stockLeft={stockLeft} />
      ),
    })
  }
  return (
    <div
      className="flex items-center justify-between rounded-lg border-2 p-4 transition-colors hover:border-primary"
      onClick={handleSelectTicket}
    >
      <div>
        <h3 className="text-lg font-semibold">{ticket.variant}</h3>

        <p
          className={`mt-1 text-sm ${
            stockLeft === 0
              ? "text-red-500"
              : stockLeft <= 5
                ? "text-orange-500"
                : stockLeft <= 20
                  ? "text-yellow-600"
                  : "text-muted-foreground"
          }`}
        >
          {stockLeft === 0 ? "Sold Out" : `${stockLeft} stock left`}
        </p>
      </div>

      <div className="text-right">
        <div className="text-xl font-bold text-primary">
          Rp {Number(ticket.price).toLocaleString("id-ID")}
        </div>

        <Button className="mt-3" disabled={stockLeft === 0}>
          {stockLeft === 0 ? "Sold Out" : "Select"}
        </Button>
      </div>
    </div>
  )
}

function BuyForm({ ticket, eventId, stockLeft }: Props) {
  const { user } = useUser()
  const [buyCount, setBuyCount] = React.useState(1)
  const [isLoading, setIsLoading] = React.useState(false)
  const { closeDrawer, setDisableClose } = useDrawer()
  const handleChange = (value: string) => {
    const parsed = Number(value)
    if (Number.isNaN(parsed)) {
      return
    }

    const clampedValue = Math.min(stockLeft, Math.max(1, parsed))
    setBuyCount(clampedValue)
  }
  const buy = async () => {
    if (!user) return alert("Please Login First")
    setDisableClose(true)
    setIsLoading(true)
    createTransaction(user.id, eventId, ticket.variant, buyCount)
      .then((res) => {
        console.log(res)
        toast(JSON.stringify(res))
        res.isError ? toast(res.message) : window.open(res.message)
      })
      .catch((e) => {
        toast(e instanceof Error ? e.message : "prisma error")
      })
      .finally(() => {
        setDisableClose(false)
        closeDrawer()
      })
  }

  return isLoading ? (
    <Loading />
  ) : (
    <div className="flex flex-col items-center justify-center gap-y-3">
      <div className="flex w-full items-center justify-center gap-2">
        <div className="flex items-center justify-center gap-2 p-0">
          <Button onClick={() => setBuyCount(buyCount - 1)}>
            <Minus />
          </Button>
          <Input
            type="number"
            min={1}
            max={stockLeft}
            value={buyCount}
            onChange={(e) => handleChange(e.target.value)}
            className="numInput h-11 w-24 text-center text-base"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
        <Button onClick={() => setBuyCount(buyCount + 1)}>
          <Plus />
        </Button>
      </div>
      <p className="text-lg font-bold">
        Total: Rp{" "}
        {Number((ticket.price as any) * buyCount).toLocaleString("id-ID")}
      </p>
      <Button
        className="mt-1 h-12 p-4 text-lg"
        disabled={stockLeft === 0}
        onClick={buy}
      >
        {stockLeft === 0 ? "Sold Out" : "Buy Now"}
      </Button>
    </div>
  )
}

function Loading() {
  return (
    <div className="flex flex-col items-center justify-center gap-y-3">
      <div className="animate-spin py-6">
        <Loader />
      </div>
    </div>
  )
}
