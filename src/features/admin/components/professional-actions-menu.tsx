"use client"

import { Ellipsis } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { notifyComingSoon } from "@/lib/coming-soon"

import type { AdminProfessional } from "../types"

interface ProfessionalActionsMenuProps {
  professional: AdminProfessional
  onViewDetails: (professional: AdminProfessional) => void
  onToggleSuspension: (professional: AdminProfessional) => void
}

export function ProfessionalActionsMenu({
  professional,
  onViewDetails,
  onToggleSuspension,
}: ProfessionalActionsMenuProps) {
  const isVerified = professional.verification === "verified"

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Actions for ${professional.name}`}
            className="text-ink-strong"
          />
        }
      >
        <Ellipsis aria-hidden="true" className="size-6" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={() => onViewDetails(professional)}>
          View details
        </DropdownMenuItem>
        {professional.availability === "suspended" ? (
          <DropdownMenuItem onClick={() => onToggleSuspension(professional)}>
            Reactivate professional
          </DropdownMenuItem>
        ) : isVerified ? (
          <DropdownMenuItem variant="destructive" onClick={() => onToggleSuspension(professional)}>
            Suspend professional
          </DropdownMenuItem>
        ) : (
          <>
            <DropdownMenuItem onClick={() => onViewDetails(professional)}>
              Review application
            </DropdownMenuItem>
            <DropdownMenuItem onClick={notifyComingSoon}>Request information</DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
