import { formatMonthDayYear } from "@/lib/date"

import type { PaymentCard, Subscription } from "../types"

const CARD_BRANDS: Record<string, string> = {
  amex: "American Express",
  diners: "Diners Club",
  discover: "Discover",
  jcb: "JCB",
  mastercard: "Mastercard",
  unionpay: "UnionPay",
  visa: "Visa",
}

export const getCardBrand = ({ brand }: PaymentCard) => CARD_BRANDS[brand] ?? "Card"

export const describeCard = (card: PaymentCard | null) =>
  card ? `${getCardBrand(card)} ending in ${card.last4}` : "Not set"

const STATUS_LABELS: Record<Subscription["status"], string> = {
  active: "Active",
  "past-due": "Payment failed",
  ending: "Cancelled",
}

export function describeSubscription({ status, periodEnd, hasScheduledChange }: Subscription) {
  const dateLabel =
    status === "ending"
      ? "Membership ends"
      : hasScheduledChange
        ? "Plan changes on"
        : "Next billing date"

  return {
    statusLabel: STATUS_LABELS[status],
    dateLabel,
    date: formatMonthDayYear(periodEnd),
  }
}
