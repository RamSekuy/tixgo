"use client"
import { logoutAction } from "@/actions/auth"
import { userSchema } from "@/lib/schema"
import actionToast from "@/lib/toast"
import { useRouter } from "next/navigation"
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react"
import z from "zod"

type user = z.infer<typeof userSchema>
type UserContextType = {
  user: user | null
  setUser: (user: user | null) => void
  logout: () => void
}
const UserContext = createContext<UserContextType | undefined>(undefined)

type UserProviderProps = { children: ReactNode; init?: user | null }

export function UserProvider({ children, init = null }: UserProviderProps) {
  const { push } = useRouter()
  const logout = useCallback(() => {
    actionToast(
      logoutAction(),
      () => {
        push("/auth")
      },
      "Logging out..."
    )
  }, [])
  const [user, setUser] = useState<user | null>(init || null)

  return (
    <UserContext.Provider value={{ user, logout, setUser }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error("useUser must be used within UserProvider")
  }
  return context
}
