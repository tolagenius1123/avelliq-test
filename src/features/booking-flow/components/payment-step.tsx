"use client"

import { PaymentElement } from "@stripe/react-stripe-js"
import { LockKeyhole } from "lucide-react"

import type { Professional } from "@/features/professionals/types"

import { stripePromise } from "../lib/stripe"
import { BookingPanel } from "./booking-panel"

const NOTE_CLASS =
  "flex items-center gap-3 rounded-[12px] bg-background p-4 text-sm leading-[1.3] text-muted-foreground"

export function PaymentStep({ professional }: { professional: Professional }) {
  if (!stripePromise) {
    return (
      <BookingPanel title="Secure payment" description="Card payments aren't set up yet.">
        <p role="status" className={NOTE_CLASS}>
          You can&apos;t complete a booking right now. Please try again later.
        </p>
      </BookingPanel>
    )
  }

  return (
    <BookingPanel
      title="Secure payment"
      description="Your card is only charged when you confirm on the next step."
    >
      <PaymentElement options={{ layout: "tabs" }} />
      <p className={NOTE_CLASS}>
        <LockKeyhole
          aria-hidden="true"
          strokeWidth={1.5}
          className="size-5 shrink-0 text-ink-strong"
        />
        Card details go straight to Stripe. Avelliq never stores them, and they are not shared with{" "}
        {professional.shortName}.
      </p>
    </BookingPanel>
  )
}
