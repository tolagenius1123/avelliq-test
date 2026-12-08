"use client"

import {
  BadgeCheck,
  CalendarDays,
  Clock,
  MapPin,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"
import { toast } from "sonner"

import { Button, buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { ProfessionalPortrait } from "@/features/professionals/components/professional-portrait"
import { formatCurrency } from "@/lib/currency"
import { formatHours, formatLongDate, formatTimeRange } from "@/lib/date"
import { cn } from "@/lib/utils"

import { respondToCareRequest } from "../lib/care-request-store"
import { formatDistance, getEstimatedTotal } from "../lib/care-request-status"
import { clientConversationHref } from "../lib/routes"
import type { CareRequest } from "../types"
import { CareRequestStatusPill } from "./care-request-status-pill"

const PILL_ACTION_CLASS = "h-12 flex-1 rounded-full text-base font-normal"

function DetailsSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-lg leading-[1.3] font-medium text-ink-strong">{title}</h3>
      {children}
    </section>
  )
}

function ClientSummary({ client }: Pick<CareRequest, "client">) {
  const { name, rating, reviewCount, isVerified } = client

  return (
    <div className="flex items-center gap-4">
      <ProfessionalPortrait
        professional={client}
        sizes="88px"
        className="size-20 shrink-0 rounded-full text-2xl"
      />
      <div className="flex min-w-0 flex-col gap-1 text-sm text-muted-foreground">
        <p className="flex items-center gap-1.5 font-heading text-xl leading-[1.2] font-medium text-ink-strong">
          {name}
          {isVerified && (
            <BadgeCheck aria-label="Verified" strokeWidth={1.5} className="size-5 text-primary" />
          )}
        </p>
        <p>Client</p>
        {rating !== undefined && (
          <p>
            <span aria-hidden="true" className="text-star">
              ★{" "}
            </span>
            <span className="font-medium text-ink-strong">{rating}</span> ({reviewCount} reviews)
          </p>
        )}
      </div>
    </div>
  )
}

function RequestActions({ request, onClose }: { request: CareRequest; onClose: () => void }) {
  const { id, client, status } = request
  const messageLink = (
    <Link
      href={clientConversationHref(client.id)}
      className={cn(buttonVariants({ variant: "outline-primary" }), PILL_ACTION_CLASS, "w-full")}
    >
      Message client
    </Link>
  )

  if (status !== "pending") return messageLink

  const respond = (response: "accepted" | "declined") => {
    respondToCareRequest(id, response)
    toast.success(
      response === "accepted"
        ? `You accepted ${client.name}'s request.`
        : `You declined ${client.name}'s request.`
    )
    onClose()
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 min-[400px]:flex-row">
        <Button className={PILL_ACTION_CLASS} onClick={() => respond("accepted")}>
          Accept request
        </Button>
        <Button
          className={cn(PILL_ACTION_CLASS, "bg-support text-white hover:bg-support/90")}
          onClick={() => respond("declined")}
        >
          Decline request
        </Button>
      </div>
      {messageLink}
    </div>
  )
}

interface CareRequestDetailsSheetProps {
  request?: CareRequest
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CareRequestDetailsSheet({
  request,
  open,
  onOpenChange,
}: CareRequestDetailsSheetProps) {
  const facts: { icon: LucideIcon; text: string }[] = request
    ? [
        { icon: UsersRound, text: `${request.service} · ${request.careFor}` },
        { icon: CalendarDays, text: formatLongDate(request.start) },
        {
          icon: Clock,
          text: `${formatTimeRange(request.start, request.end)} (${formatHours(request.hours)})`,
        },
        { icon: MapPin, text: formatDistance(request.distanceMiles) },
      ]
    : []

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        showCloseButton={false}
        overlayClassName="bg-black/30 supports-backdrop-filter:backdrop-blur-none"
        className="gap-0 data-[side=right]:w-full data-[side=right]:border-l-0 data-[side=right]:sm:inset-y-4 data-[side=right]:sm:right-4 data-[side=right]:sm:h-auto data-[side=right]:sm:max-w-110 sm:rounded-[16px]"
      >
        {request && (
          <>
            <SheetHeader className="flex-row items-center gap-4 px-5 pt-5 pb-3">
              <SheetTitle className="flex-1 font-heading text-xl leading-[1.2] font-medium text-ink-strong">
                Request details
              </SheetTitle>
              <SheetDescription className="sr-only">
                Care request from {request.client.name}
              </SheetDescription>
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
              <div className="flex items-start justify-between gap-3">
                <ClientSummary client={request.client} />
                <CareRequestStatusPill status={request.status} />
              </div>
              <Separator className="bg-stroke/60" />

              <DetailsSection title="Service details">
                <ul className="flex flex-col gap-3">
                  {facts.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-center gap-2.5 text-base">
                      <Icon aria-hidden="true" strokeWidth={1.5} className="size-5 shrink-0" />
                      {text}
                    </li>
                  ))}
                </ul>
              </DetailsSection>
              <Separator className="bg-stroke/60" />

              <DetailsSection title="Service description">
                <p className="rounded-[8px] bg-background p-3 text-ink-strong">
                  {request.description}
                </p>
              </DetailsSection>
              <Separator className="bg-stroke/60" />

              <DetailsSection title="Estimated payment">
                <div className="flex flex-col gap-1">
                  <p className="font-heading text-3xl leading-[1.2] font-medium text-ink-strong">
                    {formatCurrency(getEstimatedTotal(request))}
                  </p>
                  <p className="text-muted-foreground">
                    {formatCurrency(request.hourlyRate)}/hour · {formatHours(request.hours)}
                  </p>
                </div>
              </DetailsSection>
            </div>

            <div className="border-t-[0.5px] border-stroke p-5">
              <RequestActions request={request} onClose={() => onOpenChange(false)} />
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
