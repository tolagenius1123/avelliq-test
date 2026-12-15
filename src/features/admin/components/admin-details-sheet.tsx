"use client"

import { CircleAlert, X } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { FLOATING_SHEET_OVERLAY_CLASS } from "@/features/dashboard/lib/floating-sheet"

export const SHEET_ACTION_CLASS = "h-auto flex-1 px-4 py-3.5 text-base"

export function SheetSectionTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">{children}</h3>
  )
}

export function SheetDetail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.25 text-sm leading-[1.3]">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-ink-strong">{children}</dd>
    </div>
  )
}

interface SheetQueryContentProps<T> {
  data: T | undefined
  isError: boolean
  onRetry: () => void
  children: (data: T) => ReactNode
}

/** The drawer opens at once from the list row; the full record fills in when it arrives. */
export function SheetQueryContent<T>({
  data,
  isError,
  onRetry,
  children,
}: SheetQueryContentProps<T>) {
  if (data) return children(data)

  if (isError) {
    return (
      <div className="flex flex-col items-center gap-4 px-5 py-14 text-center sm:px-7">
        <CircleAlert aria-hidden="true" strokeWidth={1.5} className="size-8 text-primary" />
        <p className="text-sm leading-[1.3] text-muted-foreground">
          We couldn&apos;t load these details. Check your connection and try again.
        </p>
        <Button variant="outline-primary" size="pill-sm" onClick={onRetry}>
          Try again
        </Button>
      </div>
    )
  }

  return (
    <div
      role="status"
      aria-label="Loading details"
      className="flex flex-col gap-6 px-5 py-7 sm:px-7"
    >
      <Skeleton className="h-8 w-2/3 rounded-[8px] bg-background" />
      <Skeleton className="h-20 rounded-[10px] bg-background" />
      <Skeleton className="h-40 rounded-[10px] bg-background" />
      <Skeleton className="h-32 rounded-[10px] bg-background" />
    </div>
  )
}

interface AdminDetailsSheetProps {
  title: string
  subtitle?: string
  description: string
  open: boolean
  onOpenChange: (open: boolean) => void
  actions: ReactNode
  children: ReactNode
}

export function AdminDetailsSheet({
  title,
  subtitle,
  description,
  open,
  onOpenChange,
  actions,
  children,
}: AdminDetailsSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        showCloseButton={false}
        overlayClassName={FLOATING_SHEET_OVERLAY_CLASS}
        className="gap-0 shadow-[0px_4px_8px_0px_rgba(142,141,208,0.16)] data-[side=right]:w-full data-[side=right]:border-l-0 data-[side=right]:sm:max-w-150"
      >
        <SheetHeader className="h-22 shrink-0 flex-row items-center justify-between border-b border-stroke pr-6 pl-5 sm:pl-7">
          <div className="flex min-w-0 flex-col gap-1">
            <SheetTitle className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
              {title}
            </SheetTitle>
            {subtitle && <p className="text-sm leading-[1.3] text-muted-foreground">{subtitle}</p>}
          </div>
          <SheetDescription className="sr-only">{description}</SheetDescription>
          <SheetClose
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                aria-label={`Close ${title.toLowerCase()}`}
                className="rounded-full bg-background text-ink-strong"
              />
            }
          >
            <X aria-hidden="true" className="size-5" />
          </SheetClose>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>

        <SheetFooter className="h-22 shrink-0 flex-row gap-3 border-t border-stroke px-5 py-5 sm:px-7">
          {actions}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
