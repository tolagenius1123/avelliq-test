"use client"

import { CalendarDays, CircleCheck, Download, FileText, Headset, X } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

import { ComingSoonButton } from "@/components/shared/coming-soon-button"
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
import { ROUTES } from "@/config/site"
import { ProfessionalPortrait } from "@/features/professionals/components/professional-portrait"
import { formatCurrency } from "@/lib/currency"
import { formatDateTime } from "@/lib/date"
import { cn } from "@/lib/utils"

import type { Payment } from "../types"
import { PaymentMethod, PaymentStatusBadge, describeService } from "./payment-parts"

function ReceiptSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h3 className="text-base leading-[1.4] font-medium text-black">{title}</h3>
      {children}
    </section>
  )
}

function ReceiptRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <dt className="text-black">{label}</dt>
      <dd className="text-right font-semibold text-muted-foreground">{children}</dd>
    </div>
  )
}

function ReceiptBody({ payment }: { payment: Payment }) {
  const { id, paidAt, refundedAt, amount, service, professional, method } = payment

  return (
    <div className="flex flex-1 flex-col gap-6 overflow-y-auto overscroll-contain px-6 pb-6 text-sm leading-[1.4] text-ink-body">
      <div className="flex items-center gap-3 rounded-[12px] bg-sage p-4">
        <span className="flex size-7.5 shrink-0 items-center justify-center rounded-[6px] bg-background">
          <CircleCheck aria-hidden="true" strokeWidth={1.75} className="size-4.5 text-primary" />
        </span>
        <div className="flex flex-col gap-0.5 text-black">
          <p className="text-base font-medium">
            {refundedAt ? "Payment refunded" : "Payment successful"}
          </p>
          <p>
            {refundedAt
              ? "Your booking was cancelled and the full amount was returned to your card."
              : "Your payment was processed successfully."}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <p className="text-4xl leading-[1.3] font-semibold text-ink-strong">
          {formatCurrency(amount)}
        </p>
        <Separator orientation="vertical" className="hidden h-9 bg-stroke min-[400px]:block" />
        <p className="flex items-center gap-1.25 text-ink-body">
          <CalendarDays aria-hidden="true" strokeWidth={1.5} className="size-5" />
          <time dateTime={paidAt.toISOString()}>{formatDateTime(paidAt)}</time>
        </p>
      </div>
      <Separator className="bg-stroke/60" />

      <ReceiptSection title="Service information">
        <div className="flex items-start gap-5">
          <ProfessionalPortrait
            professional={professional}
            sizes="76px"
            className="size-19 shrink-0 rounded-[8px] text-xl"
          />
          <div className="flex min-w-0 flex-col gap-1">
            <p className="text-base font-medium text-ink-strong">{service}</p>
            <p className="text-muted-foreground">{describeService(payment)}</p>
            <p className="mt-2">
              Provider: <span className="font-medium text-ink-strong">{professional.name}</span>
            </p>
          </div>
        </div>
      </ReceiptSection>
      <Separator className="bg-stroke/60" />

      <ReceiptSection title="Transaction details">
        <dl className="flex flex-col">
          <ReceiptRow label="Transaction ID">{id}</ReceiptRow>
          <ReceiptRow label="Payment method">
            <PaymentMethod label={method} />
          </ReceiptRow>
          <ReceiptRow label="Payment status">
            <PaymentStatusBadge refundedAt={refundedAt} />
          </ReceiptRow>
          <ReceiptRow label="Payment date">{formatDateTime(paidAt)}</ReceiptRow>
          {refundedAt && <ReceiptRow label="Refund date">{formatDateTime(refundedAt)}</ReceiptRow>}
          <ReceiptRow label="Amount">{formatCurrency(amount)}</ReceiptRow>
        </dl>
      </ReceiptSection>
      <Separator className="bg-stroke/60" />

      <ReceiptSection title="Receipt">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-3 text-muted-foreground">
            <FileText aria-hidden="true" strokeWidth={1.5} className="size-6 text-ink-strong" />
            Get a copy of your payment receipt
          </p>
          <ComingSoonButton
            variant="ghost"
            size="icon-lg"
            aria-label="Download receipt"
            className="text-ink-strong"
          >
            <Download aria-hidden="true" strokeWidth={1.5} className="size-6" />
          </ComingSoonButton>
        </div>
      </ReceiptSection>
      <Separator className="bg-stroke/60" />

      <Link
        href={ROUTES.help}
        className={cn(buttonVariants({ size: "pill-lg" }), "w-full font-normal sm:w-fit")}
      >
        <Headset aria-hidden="true" strokeWidth={1.5} className="size-5" />
        Contact support
      </Link>
    </div>
  )
}

interface PaymentReceiptSheetProps {
  payment?: Payment
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PaymentReceiptSheet({ payment, open, onOpenChange }: PaymentReceiptSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        showCloseButton={false}
        overlayClassName="bg-primary/30 supports-backdrop-filter:backdrop-blur-none"
        className="gap-0 data-[side=right]:w-full data-[side=right]:border-l-0 data-[side=right]:sm:inset-y-4 data-[side=right]:sm:right-4 data-[side=right]:sm:h-auto data-[side=right]:sm:max-w-120 sm:rounded-[16px]"
      >
        {payment && (
          <>
            <SheetHeader className="flex-row items-center gap-4 px-6 pt-4 pb-3">
              <SheetTitle className="flex-1 font-heading text-xl leading-[1.2] font-medium text-ink-strong">
                Payment details
              </SheetTitle>
              <SheetDescription className="sr-only">
                Receipt for {payment.service} with {payment.professional.name}
              </SheetDescription>
              <SheetClose
                render={
                  <Button
                    variant="ghost"
                    size="icon-lg"
                    aria-label="Close payment details"
                    className="-mr-2 text-ink-strong"
                  />
                }
              >
                <X aria-hidden="true" strokeWidth={1.5} className="size-6" />
              </SheetClose>
            </SheetHeader>
            <ReceiptBody payment={payment} />
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
