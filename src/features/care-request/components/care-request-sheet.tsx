"use client"

import { CalendarDays, Clock, MapPin, Sun, UsersRound, X, type LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  FLOATING_SHEET_CLASS,
  FLOATING_SHEET_OVERLAY_CLASS,
} from "@/features/dashboard/lib/floating-sheet"
import { formatLongDate } from "@/lib/date"
import { cn } from "@/lib/utils"

import { describeCareRequest } from "../lib/format"
import type { CareRequest } from "../types"

export function CareRequestSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-lg leading-[1.3] font-medium text-ink-strong">{title}</h3>
      {children}
    </section>
  )
}

/** What the client asked for, as both sides see it. */
export function CareRequestFacts({ request }: { request: CareRequest }) {
  const { hours, children, timeOfDay } = describeCareRequest(request)
  const facts: { icon: LucideIcon; text: string }[] = [
    { icon: UsersRound, text: `${request.service} · ${children}` },
    { icon: CalendarDays, text: `Starts ${formatLongDate(request.startDate)}` },
    { icon: Clock, text: hours },
    { icon: Sun, text: timeOfDay },
    { icon: MapPin, text: request.location },
  ]

  return (
    <>
      <CareRequestSection title="Care details">
        <ul className="flex flex-col gap-3">
          {facts.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-2.5 text-base">
              <Icon aria-hidden="true" strokeWidth={1.5} className="size-5 shrink-0" />
              {text}
            </li>
          ))}
        </ul>
      </CareRequestSection>
      {request.specialRequirements && (
        <>
          <Separator className="bg-stroke/60" />
          <CareRequestSection title="Special requirements">
            <p className="rounded-[8px] bg-background p-3 whitespace-pre-line text-ink-strong">
              {request.specialRequirements}
            </p>
          </CareRequestSection>
        </>
      )}
    </>
  )
}

interface CareRequestSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  description: string
  children: ReactNode
  footer?: ReactNode
}

export function CareRequestSheet({
  open,
  onOpenChange,
  description,
  children,
  footer,
}: CareRequestSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        showCloseButton={false}
        overlayClassName={FLOATING_SHEET_OVERLAY_CLASS}
        className={cn(FLOATING_SHEET_CLASS, "data-[side=right]:sm:max-w-110")}
      >
        <SheetHeader className="flex-row items-center gap-4 px-5 pt-5 pb-3">
          <SheetTitle className="flex-1 font-heading text-xl leading-[1.2] font-medium text-ink-strong">
            Request details
          </SheetTitle>
          <SheetDescription className="sr-only">{description}</SheetDescription>
          <SheetClose
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                aria-label="Close request details"
                className="-mr-2 text-ink-strong"
              />
            }
          >
            <X aria-hidden="true" strokeWidth={1.5} className="size-6" />
          </SheetClose>
        </SheetHeader>
        <div className="flex flex-1 flex-col gap-5 overflow-y-auto overscroll-contain px-5 pb-5 text-sm leading-[1.4] text-ink-body">
          {children}
        </div>
        {footer && <div className="border-t-[0.5px] border-stroke p-5">{footer}</div>}
      </SheetContent>
    </Sheet>
  )
}
