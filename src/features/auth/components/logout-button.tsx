"use client"

import type { ComponentProps } from "react"

import { Button } from "@/components/ui/button"

import { useLogout } from "../hooks/use-auth-queries"

export function LogoutButton({
  children,
  ...props
}: Omit<ComponentProps<typeof Button>, "onClick">) {
  const { mutate: logout, isPending } = useLogout()

  return (
    <Button disabled={isPending} aria-busy={isPending} onClick={() => logout()} {...props}>
      {children}
    </Button>
  )
}
