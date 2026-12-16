import { formatCurrency } from "@/lib/currency"

import type { Booking } from "../types"

type PaymentDetails = Pick<Booking, "status" | "price" | "paymentLabel" | "paidAt" | "refundedAt">

/** A booking that is still awaiting confirmation has not been charged. */
export function describePayment({
  status,
  price,
  paymentLabel,
  paidAt,
  refundedAt,
}: PaymentDetails) {
  const total = formatCurrency(price.total)

  if (status === "pending") {
    return {
      amount: `${total} estimated`,
      headline: `Estimated ${total}`,
      receipt: `Estimated ${total} · No charge yet`,
      note: `${paymentLabel} is only charged once confirmed.`,
    }
  }

  if (refundedAt) {
    return {
      amount: `${total} refunded`,
      headline: `Refunded ${total}`,
      receipt: `Refunded ${total} · ${paymentLabel}`,
      note: `Refunded to ${paymentLabel}. It can take 5 to 10 business days to appear.`,
    }
  }

  if (status === "cancelled" && !paidAt) {
    return {
      amount: "Not charged",
      headline: "Not charged",
      receipt: "You were not charged",
      note: "You were not charged for this booking.",
    }
  }

  return {
    amount: `${total} paid`,
    headline: `Paid ${total}`,
    receipt: `Paid ${total} · ${paymentLabel}`,
    note: `Paid with ${paymentLabel}.`,
  }
}

const CARD_BRANDS: Record<string, string> = {
  amex: "American Express",
  diners: "Diners Club",
  discover: "Discover",
  jcb: "JCB",
  mastercard: "Mastercard",
  unionpay: "UnionPay",
  visa: "Visa",
}

/** Mirrors describeCard in the server's booking rules. */
export const formatCardLabel = (card: { brand: string; last4: string } | null | undefined) =>
  card ? `${CARD_BRANDS[card.brand] ?? "Card"} ending in ${card.last4}` : "Card"
