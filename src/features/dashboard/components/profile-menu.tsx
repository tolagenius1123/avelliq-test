"use client"

import { ChevronDown, LogOut, Settings } from "lucide-react"
import Link from "next/link"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ROUTES } from "@/config/site"
import { useAuthenticatedUser, useLogout } from "@/features/auth/hooks/use-auth-queries"
import { getInitials } from "@/lib/utils"

export function ProfileMenu() {
  const { displayName: fullName, role } = useAuthenticatedUser()
  const settingsHref = role === "PROFESSIONAL" ? ROUTES.professionalSettings : ROUTES.settings
  const { mutate: logout, isPending: isLoggingOut } = useLogout()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            aria-label={`Account menu for ${fullName}`}
            className="h-9.5 gap-1.5 rounded-full bg-linen px-1 pr-2 text-xs font-normal text-ink-body"
          />
        }
      >
        <Avatar className="size-7.5">
          <AvatarFallback className="text-xs">{getInitials(fullName)}</AvatarFallback>
        </Avatar>
        <span className="hidden sm:inline">{fullName}</span>
        <ChevronDown aria-hidden="true" strokeWidth={1.5} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem render={<Link href={settingsHref} />}>
          <Settings aria-hidden="true" />
          Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled={isLoggingOut} onClick={() => logout()}>
          <LogOut aria-hidden="true" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
