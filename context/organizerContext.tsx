"use client"
import { organizerLogoutAction } from "@/actions/authOrganizer"
import { TUserSchema } from "@/lib/schema"
import actionToast from "@/lib/toast"
import { useRouter } from "next/navigation"
import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
  useCallback,
} from "react"

export type OrganizerState = {
  name: string
  email: string
  company_name: string
}

type OrganizerContextType = {
  organizer: OrganizerState
  setOrganizer: (organizer: OrganizerState) => void
  logout: (errMsg?: string) => void
}
const OrganizerContext = createContext<OrganizerContextType | undefined>(
  undefined
)

type organizerProviderProps = {
  children: ReactNode
  init: OrganizerState
}

export function OrganizerProvider({ children, init }: organizerProviderProps) {
  const { push } = useRouter()
  const logout = useCallback((errMsg?: string) => {
    actionToast(
      organizerLogoutAction(),
      () => {
        push("/login-organizer")
      },
      errMsg ? errMsg + `\n Logging out` : "Logging out..."
    )
  }, [])
  const [organizer, setOrganizer] = useState(init)

  return (
    <OrganizerContext.Provider value={{ organizer, logout, setOrganizer }}>
      {children}
    </OrganizerContext.Provider>
  )
}

export function useOrganizer() {
  const context = useContext(OrganizerContext)
  if (context === undefined) {
    throw new Error("useOrganizer must be used within organizerProvider")
  }
  return context
}
