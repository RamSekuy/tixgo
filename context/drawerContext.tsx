"use client"

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import React, { useState } from "react"

type DrawerOptions = {
  title?: React.ReactNode
  description?: React.ReactNode
  content: React.ReactNode
}

type DrawerContextValue = {
  openDrawer: (options: DrawerOptions) => void
  closeDrawer: () => void
  setDisableClose: (disabled?: boolean) => void
}

const DrawerContext = React.createContext<DrawerContextValue | undefined>(
  undefined
)

export function DrawerProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = React.useState(false)
  const [drawerOptions, setDrawerOptions] =
    React.useState<DrawerOptions | null>(null)

  const openDrawer = React.useCallback((options: DrawerOptions) => {
    setDrawerOptions(options)
    setIsOpen(true)
  }, [])

  const closeDrawer = React.useCallback(() => {
    if (!disableClose) {
      setIsOpen(false)
      setDrawerOptions(null)
    }
  }, [])

  const [disableClose, setDisableClose] = useState(false)
  return (
    <DrawerContext.Provider
      value={{
        openDrawer,
        closeDrawer,
        setDisableClose: (disabled = false) => setDisableClose(disabled),
      }}
    >
      {children}
      <Drawer
        open={isOpen}
        dismissible={true}
        onOpenChange={(open) => {
          if (!open) {
            if (disableClose) return
            closeDrawer()
            return
          }

          setIsOpen(true)
        }}
      >
        <DrawerContent className="max-h-[85vh] rounded-t-2xl border bg-background p-0">
          {drawerOptions ? (
            <>
              {(drawerOptions.title || drawerOptions.description) && (
                <DrawerHeader className="border-b px-4 py-4 text-left">
                  {drawerOptions.title ? (
                    <DrawerTitle>{drawerOptions.title}</DrawerTitle>
                  ) : null}
                  {drawerOptions.description ? (
                    <DrawerDescription>
                      {drawerOptions.description}
                    </DrawerDescription>
                  ) : null}
                </DrawerHeader>
              )}
              <div className="px-4 py-4">{drawerOptions.content}</div>
            </>
          ) : null}
        </DrawerContent>
      </Drawer>
    </DrawerContext.Provider>
  )
}

export function useDrawer() {
  const context = React.useContext(DrawerContext)

  if (!context) {
    throw new Error("useDrawer must be used within a DrawerProvider")
  }

  return context
}
