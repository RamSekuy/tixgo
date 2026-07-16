"use client"
import actionToast from "@/lib/toast"
import React from "react"

type Props = Omit<React.FormHTMLAttributes<HTMLFormElement>, "action"> & {
  children?: React.ReactNode
  action: (
    formData: FormData
  ) => Promise<{ isError: boolean; message: string; data?: any }>
  onSuccess?: (res: any) => void
  method?: "POST" | "DELETE" | "PATCH" | "GET"
}

export default function ActionForm({
  children,
  action,
  onSuccess,
  method,
  encType,
  ...props
}: Props) {
  const onSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const promise = action(formData)
    actionToast(promise, onSuccess)
  }
  return (
    <form
      onSubmit={onSubmit}
      method={method || "POST"}
      encType={encType || "multipart/form-data"}
      {...props}
    >
      {children}
    </form>
  )
}
