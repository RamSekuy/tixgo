import { CSSProperties } from "react"
import { toast } from "sonner"

export default function actionToast<T = any>(
  promise: Promise<{ message: string; data?: T; isError?: boolean }>,
  onSuccess: (res: T) => void = () => {},
  loading: string = "Loading..."
) {
  const newPromise = new Promise<{ message: string; data?: T }>(
    async (resolve, reject) => {
      const res = await promise
      console.log(res)
      if (res.isError) {
        reject(res)
      }
      resolve(res as { message: string; data?: T })
    }
  )
  toast.promise(newPromise, {
    success: (res) => {
      onSuccess(res?.data as T)
      return {
        style: { color: "white", backgroundColor: "green" },
        message: res.message || "Success",
      }
    },
    loading,
    error: (e) => {
      const style: CSSProperties = { backgroundColor: "red", color: "white" }
      return {
        message: e.message || "DEFAULT ERROR MESSAGE",
        style,
      }
    },
  })
}
