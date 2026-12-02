import { toast } from "sonner"

import { getApiErrorMessage } from "@/lib/api/api-client"

import { AUTH_ROUTES } from "./data/content"
import type { AuthMode, AuthRole } from "./types"

export function parseAuthRole(value: string | string[] | undefined): AuthRole {
  return value === "professional" ? "professional" : "client"
}

export function authHref(mode: AuthMode, role: AuthRole) {
  const path = AUTH_ROUTES[mode]
  return role === "client" ? path : `${path}?role=${role}`
}

export async function runWithErrorToast(request: () => Promise<void>, errorMessage: string) {
  try {
    await request()
    return true
  } catch (error) {
    console.error(errorMessage, error)
    toast.error(getApiErrorMessage(error, errorMessage))
    return false
  }
}
