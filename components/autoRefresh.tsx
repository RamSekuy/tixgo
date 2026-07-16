"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function AutoRefresh({ delay }: { delay: number }) {
  const router = useRouter()
  useEffect(() => {
    const id = setInterval(() => {
      console.log("Refresh")
      router.refresh()
    }, delay * 1000)

    return () => clearInterval(id)
  }, [delay, router])

  return null
}
