"use client"

import Link from "next/link"
import type { ComponentProps } from "react"

import { Button } from "@/components/ui/button"
import { ROUTES } from "@/config/site"
import { useSignedInHome } from "@/features/auth/hooks/use-auth-queries"

import { ButtonArrow } from "./button-arrow"

type FindCareButtonProps = Pick<
  ComponentProps<typeof Button>,
  "variant" | "size" | "className" | "children"
> & {
  withArrow?: boolean
}

export function FindCareButton({
  variant,
  size = "pill-lg",
  className,
  withArrow = false,
  children = "Discover Your Support",
}: FindCareButtonProps) {
  const signedInHome = useSignedInHome()

  return (
    <Button
      variant={variant}
      size={size}
      nativeButton={false}
      render={<Link href={signedInHome ?? `${ROUTES.signIn}?role=client`} />}
      className={className}
    >
      {children}
      {withArrow && <ButtonArrow />}
    </Button>
  )
}
