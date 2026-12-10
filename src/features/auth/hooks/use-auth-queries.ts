"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { ROUTES } from "@/config/site"
import { getApiErrorMessage } from "@/lib/api/api-client"

import { getCurrentUser, login, logout } from "../api"
import { ROLE_LANDING_PAGES, ROLE_SIGN_IN_PAGES } from "../data/content"
import type { AuthUser } from "../types"

const LOGOUT_ERROR_MESSAGE = "We couldn't sign you out. Please try again."

export const authKeys = {
  currentUser: ["auth", "current-user"] as const,
}

export function useCurrentUser() {
  return useQuery({ queryKey: authKeys.currentUser, queryFn: getCurrentUser })
}

/** Where a signed-in user's dashboard lives, or undefined while signed out or for roles without one. */
export function useSignedInHome() {
  const { data: user } = useCurrentUser()
  const home = user ? ROLE_LANDING_PAGES[user.role] : undefined
  return home === ROUTES.home ? undefined : home
}

/** For components rendered inside AuthGuard, where the user is always loaded. */
export function useAuthenticatedUser(): AuthUser {
  const { data } = useCurrentUser()
  if (!data) throw new Error("useAuthenticatedUser must be used inside AuthGuard")
  return data
}

export function useLogin() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: login,
    onSuccess: (user) => queryClient.setQueryData(authKeys.currentUser, user),
  })
}

export function useLogout() {
  const queryClient = useQueryClient()
  const router = useRouter()

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      const role = queryClient.getQueryData<AuthUser>(authKeys.currentUser)?.role
      router.replace(role ? ROLE_SIGN_IN_PAGES[role] : ROUTES.signIn)
      queryClient.clear()
    },
    onError: (error) => toast.error(getApiErrorMessage(error, LOGOUT_ERROR_MESSAGE)),
  })
}
