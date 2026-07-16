import { Prisma } from "@/lib/generated/prisma/client"
import { ZodError } from "zod"

// lib/action.ts
export type ActionResult<T = unknown> = {
  isError: boolean
  message: string
  data?: T
}

export function actionHandler<TArgs extends any[], TData>(
  handler: (...args: TArgs) => Promise<ActionResult<TData>>
) {
  return async (...args: TArgs): Promise<ActionResult<TData>> => {
    try {
      return await handler(...args)
    } catch (error) {
      console.error(error)

      if (error instanceof ZodError) {
        return {
          isError: true,
          message: error.issues.map((issue) => issue.message).join(" | "),
        }
      }

      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        switch (error.code) {
          case "P2002":
            return {
              isError: true,
              message: "Data already exists",
            }
          default:
            return {
              isError: true,
              message: "Database error",
            }
        }
      }

      if (error instanceof Error) {
        return {
          isError: true,
          message: error.message,
        }
      }

      return {
        isError: true,
        message: "Internal Server Error",
      }
    }
  }
}
