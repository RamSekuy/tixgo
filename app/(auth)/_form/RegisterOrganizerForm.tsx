"use client"

import { organizerRegisterAction } from "@/actions/authOrganizer"
import ActionForm from "@/components/ActionForm"
import { useRouter } from "next/navigation"

export default function RegisterOrganizerForm({
  children,
}: {
  children?: React.ReactNode
}) {
  const { push } = useRouter()
  const onSuccess = (res: any) => {
    push("/login-organizer")
  }
  return (
    <ActionForm action={organizerRegisterAction} onSuccess={onSuccess}>
      {children}
    </ActionForm>
  )
}
