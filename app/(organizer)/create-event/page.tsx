"use client"

import { useRouter } from "next/navigation"
import ActionForm from "@/components/ActionForm"
import { createEventAction } from "@/actions/events"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState, type ChangeEvent } from "react"

type TicketTier = {
  id: number
  variant: string
  price: string
  quantity: string
}

export default function Page() {
  const router = useRouter()
  const [preview, setPreview] = useState<string | null>(null)
  const [ticketTiers, setTicketTiers] = useState<TicketTier[]>([
    { id: 1, variant: "", price: "", quantity: "100" },
  ])

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) {
      setPreview(null)
      return
    }
    setPreview(URL.createObjectURL(file))
  }

  const updateTier = (
    id: number,
    field: keyof Pick<TicketTier, "variant" | "price" | "quantity">,
    value: string
  ) => {
    setTicketTiers((current) =>
      current.map((tier) =>
        tier.id === id ? { ...tier, [field]: value } : tier
      )
    )
  }

  const addTier = () => {
    setTicketTiers((current) => [
      ...current,
      {
        id: Date.now(),
        variant: "",
        price: "",
        quantity: "100",
      },
    ])
  }

  const removeTier = (id: number) => {
    setTicketTiers((current) =>
      current.length > 1 ? current.filter((tier) => tier.id !== id) : current
    )
  }

  const onSuccess = () => {
    router.push("/dashboard")
  }

  return (
    <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/20">
      <div className="mb-8 space-y-2">
        <p className="text-xs tracking-[0.3em] text-slate-400 uppercase">
          Create event
        </p>
        <h1 className="text-3xl font-semibold text-white">New event</h1>
        <p className="text-sm text-slate-400">
          Add your event details, upload an image, and create ticket stock.
        </p>
      </div>
      <ActionForm action={createEventAction} onSuccess={onSuccess}>
        <div className="grid gap-6">
          <div className="grid gap-2">
            <Label htmlFor="title">Event title</Label>
            <Input id="title" name="title" placeholder="Concert at City Hall" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <textarea
              id="description"
              name="description"
              rows={5}
              className="min-h-30 rounded-md border border-input bg-input/20 px-3 py-2 text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
              placeholder="A short description of your event"
            />
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                name="location"
                placeholder="Jakarta, Indonesia"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="eventDate">Event date</Label>
              <Input id="eventDate" name="eventDate" type="date" />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <Label>Ticket variants</Label>
                <p className="text-sm text-slate-400">
                  Add at least one ticket variant.
                </p>
              </div>
              <Button type="button" variant="outline" onClick={addTier}>
                + Add variant
              </Button>
            </div>

            <div className="space-y-3">
              {ticketTiers.map((tier, index) => (
                <div
                  key={tier.id}
                  className="grid gap-2 rounded-2xl border border-white/10 bg-slate-900/60 p-4 md:grid-cols-[1.3fr_0.8fr_0.8fr_auto]"
                >
                  <div className="grid gap-2">
                    <Label htmlFor={`ticketVariant-${tier.id}`}>
                      Variant {index + 1}
                    </Label>
                    <Input
                      id={`ticketVariant-${tier.id}`}
                      name="ticketVariant"
                      placeholder="General Admission"
                      value={tier.variant}
                      onChange={(event) =>
                        updateTier(tier.id, "variant", event.target.value)
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor={`ticketPrice-${tier.id}`}>Price</Label>
                    <Input
                      id={`ticketPrice-${tier.id}`}
                      name="ticketPrice"
                      type="number"
                      step="0.01"
                      placeholder="100.00"
                      value={tier.price}
                      onChange={(event) =>
                        updateTier(tier.id, "price", event.target.value)
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor={`ticketQuantity-${tier.id}`}>
                      Quantity
                    </Label>
                    <Input
                      id={`ticketQuantity-${tier.id}`}
                      name="ticketQuantity"
                      type="number"
                      min="1"
                      placeholder="100"
                      value={tier.quantity}
                      onChange={(event) =>
                        updateTier(tier.id, "quantity", event.target.value)
                      }
                    />
                  </div>
                  <div className="flex items-end">
                    {ticketTiers.length > 1 ? (
                      <Button
                        type="button"
                        variant="ghost"
                        className="text-red-400 hover:text-red-300"
                        onClick={() => removeTier(tier.id)}
                      >
                        Remove
                      </Button>
                    ) : (
                      <p className="text-xs text-slate-500">Min. 1</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-2 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="image">Event image</Label>
              <input
                id="image"
                name="image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="text-sm text-slate-300 file:mr-4 file:rounded-full file:border-0 file:bg-slate-800/80 file:px-4 file:py-2 file:text-sm file:text-white"
              />
            </div>
            {preview ? (
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 p-3">
                <img
                  src={preview}
                  alt="Preview"
                  className="h-32 w-full rounded-xl object-cover"
                />
              </div>
            ) : (
              <div className="flex items-center justify-center rounded-2xl border border-dashed border-white/10 bg-slate-900/70 p-4 text-sm text-slate-500">
                Image preview will appear here
              </div>
            )}
          </div>
          <div className="flex justify-end">
            <Button type="submit">Create event</Button>
          </div>
        </div>
      </ActionForm>
    </div>
  )
}
