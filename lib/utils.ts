import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getFormData(formData: FormData) {
  return Object.fromEntries(formData) as Record<string, FormDataEntryValue>
}
