import React from "react"
import OrganizerNavbar from "./_components/navbar"
import { getCurrentOrganizer } from "@/actions/authOrganizer"
import { redirect } from "next/navigation"
import { OrganizerProvider } from "@/context/organizerContext"
import { DrawerProvider } from "@/context/drawerContext"

export default async function Layout({
  children,
}: {
  children: React.ReactNode
}) {
  const organizer = await getCurrentOrganizer()
  if (!organizer) return redirect("/login-organizer")
  return (
    <OrganizerProvider init={organizer}>
      <DrawerProvider>
        <main className="container mx-auto space-y-12 px-4 py-10">
          <OrganizerNavbar organizer={organizer} />
          {children}
        </main>
      </DrawerProvider>
    </OrganizerProvider>
  )
}
