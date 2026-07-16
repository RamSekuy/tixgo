import { getCurrentUser } from "@/actions/auth"
import Navbar from "@/components/navbar"
import { DrawerProvider } from "@/context/drawerContext"
import { UserProvider } from "@/context/userContext"
import React from "react"

export default async function Layout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getCurrentUser()
  return (
    <UserProvider init={user}>
      <DrawerProvider>
        <main className="container mx-auto space-y-12 px-4 py-10">
          <Navbar user={user} />
          {children}
        </main>
      </DrawerProvider>
    </UserProvider>
  )
}
