"use client"

import {
  organizerLoginAction,
  organizerRegisterAction,
} from "@/actions/authOrganizer"
import ActionForm from "@/components/ActionForm"
import { useRouter } from "next/navigation"

export default function LoginOrganizerForm({
  children,
}: {
  children?: React.ReactNode
}) {
  const { push } = useRouter()
  const onSuccess = (res: any) => {
    push("/dashboard")
  }

  return (
    <ActionForm action={organizerLoginAction} onSuccess={onSuccess}>
      {children}
    </ActionForm>
  )
}
