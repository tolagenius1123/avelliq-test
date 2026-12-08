import { loadStripe, type StripeElementsOptions } from "@stripe/stripe-js"

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

/** Null until a publishable key is configured; checkout then explains payments are unavailable. */
export const stripePromise = publishableKey ? loadStripe(publishableKey) : null

const CENTS_PER_DOLLAR = 100

export const toCents = (dollars: number) => Math.round(dollars * CENTS_PER_DOLLAR)

/** Deferred mode: the amount is updated as the schedule changes, and the server sets the final charge. */
export const createElementsOptions = (amountInDollars: number): StripeElementsOptions => ({
  mode: "payment",
  amount: toCents(amountInDollars),
  currency: "usd",
  allowedPaymentMethodTypes: ["card"],
  appearance: {
    theme: "stripe",
    variables: { colorPrimary: "#4C5A3D", borderRadius: "8px", fontSizeBase: "16px" },
  },
})
