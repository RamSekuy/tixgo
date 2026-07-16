"use client"

import { loginAction } from "@/actions/auth"
import ActionForm from "@/components/ActionForm"
import { useRouter } from "next/navigation"

export default function LoginForm({
  children,
}: {
  children?: React.ReactNode
}) {
  const { push } = useRouter()
  const onSuccess = (res: any) => {
    push("/")
  }
  return (
    <ActionForm action={loginAction} onSuccess={onSuccess}>
      {children}
    </ActionForm>
  )
}
