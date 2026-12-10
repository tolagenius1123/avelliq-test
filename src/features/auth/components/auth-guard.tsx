"use client"

import { LoaderCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { getApiErrorMessage, isUnauthorizedError } from "@/lib/api/api-client"

import { ROLE_LANDING_PAGES, ROLE_SIGN_IN_PAGES } from "../data/content"
import { useCurrentUser } from "../hooks/use-auth-queries"
import type { UserRole } from "../types"

const LOAD_ERROR_MESSAGE = "We couldn't load your account. Please try again."

interface AuthGuardProps {
  role: UserRole
  children: ReactNode
}

export function AuthGuard({ role, children }: AuthGuardProps) {
  const router = useRouter()
  const { data: user, error, refetch, isRefetching } = useCurrentUser()
  const isSignedOut = isUnauthorizedError(error)
  const redirectTo = isSignedOut
    ? ROLE_SIGN_IN_PAGES[role]
    : user && user.role !== role
      ? ROLE_LANDING_PAGES[user.role]
      : null

  useEffect(() => {
    if (redirectTo) router.replace(redirectTo)
  }, [redirectTo, router])

  if (user && !redirectTo) return children

  if (error && !isSignedOut) {
    return (
      <GuardScreen>
        <p className="text-sm text-muted-foreground">
          {getApiErrorMessage(error, LOAD_ERROR_MESSAGE)}
        </p>
        <Button size="pill" disabled={isRefetching} onClick={() => refetch()}>
          Try again
        </Button>
      </GuardScreen>
    )
  }

  return (
    <GuardScreen>
      <LoaderCircle aria-hidden="true" className="size-6 animate-spin text-primary" />
      <span className="sr-only" role="status">
        Loading your account
      </span>
    </GuardScreen>
  )
}

function GuardScreen({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-center gap-4 bg-background px-5 text-center">
      {children}
    </div>
  )
}
