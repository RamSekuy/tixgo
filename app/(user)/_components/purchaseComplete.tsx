"use client"

import { transactionMidtransCheck } from "@/actions/transaction"
import actionToast from "@/lib/toast"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect } from "react"

export default function PurchaseComplete() {
  const { replace } = useRouter()
  const sp = useSearchParams()
  const invoice = sp.get("inv")
  useEffect(() => {
    if (invoice && window)
      actionToast(transactionMidtransCheck(invoice), () =>
        replace("/my-tickets")
      )
  }, [])
  return <></>
}
