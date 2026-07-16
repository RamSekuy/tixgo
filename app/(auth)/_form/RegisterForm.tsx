"use client"

import { registerAction } from "@/actions/auth"
import ActionForm from "@/components/ActionForm"
import { useRouter } from "next/navigation"

export default function RegisterForm({
  children,
}: {
  children?: React.ReactNode
}) {
  const { push } = useRouter()
  const onSuccess = (res: any) => {
    push("/login")
  }
  return (
    <ActionForm action={registerAction} onSuccess={onSuccess}>
      {children}
    </ActionForm>
  )
}
