"use client"

import type { ComponentProps } from "react"

import { Button } from "@/components/ui/button"

import { useOpenBillingPage } from "../hooks/use-membership"

export function BillingPageButton({
  children,
  ...props
}: Omit<ComponentProps<typeof Button>, "onClick">) {
  const { mutate, isPending } = useOpenBillingPage()

  return (
    <Button
      variant="outline-primary"
      disabled={isPending}
      aria-busy={isPending}
      onClick={() => mutate()}
      {...props}
    >
      {isPending ? "Opening..." : children}
    </Button>
  )
}
