"use client"

import { useElements, useStripe } from "@stripe/react-stripe-js"
import { useQueryClient } from "@tanstack/react-query"
import { useFormik } from "formik"
import { useEffect, useState } from "react"
import { toast } from "sonner"

import { useAuthenticatedUser } from "@/features/auth/hooks/use-auth-queries"
import { createBooking, syncBookingPayment } from "@/features/bookings/api"
import { formatCardLabel } from "@/features/bookings/lib/payment"
import { refreshBookings } from "@/features/bookings/lib/refresh-bookings"
import { getLocalTimeZone } from "@/features/bookings/lib/time-zone"
import type { Booking } from "@/features/bookings/types"
import type { ClientProfile } from "@/features/client-profile/types"
import { findCareKeys } from "@/features/find-care/hooks/find-care-keys"
import type { Professional } from "@/features/professionals/types"
import { ApiError, getApiErrorMessage } from "@/lib/api/api-client"
import { toIsoDate, type TimeRange } from "@/lib/date"
import { BOOKING_SCHEMAS, type BookingFormValues } from "@/schemas/validation-schemas"

import { BOOKING_STEPS } from "../data/steps"
import {
  DEFAULT_END_TIME,
  DEFAULT_START_TIME,
  fitTimes,
  getFirstAvailableDate,
  isBlocked,
  TIME_BLOCKED_MESSAGE,
} from "../lib/schedule"
import { toCents } from "../lib/stripe"
import { summarizeBooking } from "../lib/summary"
import type { BookingStep } from "../types"

const ERROR_MESSAGE = "We couldn't confirm your booking. You have not been charged."
const PAYMENTS_UNAVAILABLE = "Payments aren't available right now. Please try again later."

/** Stripe's own messages (for example a failed 3D Secure check) are written for users. */
class PaymentError extends Error {}

const describeError = (error: unknown) =>
  error instanceof PaymentError ? error.message : getApiErrorMessage(error, ERROR_MESSAGE)

/** The professional is booked or has blocked that time, so another time is needed. */
const isSlotTaken = (error: unknown) => error instanceof ApiError && error.status === 409

/** A single-use Stripe confirmation token for the card entered on the payment step. */
export interface PreparedPayment {
  confirmationTokenId: string
  label: string
}

const createInitialValues = (
  professional: Professional,
  today: Date,
  blockedTimes: TimeRange[],
  contactName: string,
  contact: ClientProfile | undefined
): BookingFormValues => {
  const date = toIsoDate(getFirstAvailableDate(today, professional.availableDays, blockedTimes))
  return {
    date,
    ...fitTimes(date, DEFAULT_START_TIME, DEFAULT_END_TIME, blockedTimes),
    recipient: "",
    careService: professional.careType,
    address: contact?.homeAddress ?? "",
    city: contact?.city ?? "",
    zipCode: "",
    contactName,
    contactPhone: contact?.phoneNumber ?? "",
    notes: "",
  }
}

const toCareDetails = ({
  recipient,
  address,
  city,
  zipCode,
  contactName,
  contactPhone,
  notes,
}: BookingFormValues) => ({ recipient, address, city, zipCode, contactName, contactPhone, notes })

export function useBookingFlow(
  professional: Professional,
  today: Date,
  blockedTimes: TimeRange[],
  contact: ClientProfile | undefined
) {
  const stripe = useStripe()
  const elements = useElements()
  const queryClient = useQueryClient()
  const { displayName } = useAuthenticatedUser()
  const [step, setStep] = useState<BookingStep>("schedule")
  const [booking, setBooking] = useState<Booking | null>(null)
  const [payment, setPayment] = useState<PreparedPayment | null>(null)
  const [initialValues] = useState(() =>
    createInitialValues(professional, today, blockedTimes, displayName, contact)
  )
  const stepIndex = BOOKING_STEPS.findIndex((content) => content.step === step)

  const formik = useFormik<BookingFormValues>({
    initialValues,
    validationSchema: BOOKING_SCHEMAS[step],
    onSubmit: async (values, { resetForm, setFieldError }) => {
      // Blocked time can arrive after the times were chosen.
      if (step === "schedule" && isBlocked(summarizeBooking(values, professional), blockedTimes)) {
        setFieldError("startTime", TIME_BLOCKED_MESSAGE)
        return
      }
      if (step === "payment") {
        const prepared = await preparePayment()
        if (!prepared) return
        setPayment(prepared)
        goToStep("review")
        return
      }
      if (step !== "review") {
        goToStep(BOOKING_STEPS[stepIndex + 1].step)
        return
      }

      try {
        setBooking(await confirmBooking(values))
        resetForm()
      } catch (error) {
        toast.error(describeError(error))
        setPayment(null)
        if (isSlotTaken(error)) {
          void queryClient.invalidateQueries({
            queryKey: findCareKeys.unavailableTimes(professional.id),
          })
          goToStep("schedule")
        } else {
          goToStep("payment")
        }
      }
    },
  })

  const totalInCents = toCents(summarizeBooking(formik.values, professional).price.total)

  useEffect(() => {
    elements?.update({ amount: totalInCents })
  }, [elements, totalInCents])

  // Formik touches every field on submit, so untouched steps would otherwise open showing errors.
  function goToStep(target: BookingStep) {
    formik.setErrors({})
    formik.setTouched({}, false)
    setStep(target)
  }

  async function preparePayment(): Promise<PreparedPayment | null> {
    if (!stripe || !elements) {
      toast.error(PAYMENTS_UNAVAILABLE)
      return null
    }
    // Stripe shows field errors inside the payment form itself.
    const { error: fieldError } = await elements.submit()
    if (fieldError) return null

    const { error, confirmationToken } = await stripe.createConfirmationToken({ elements })
    if (error) {
      toast.error(error.message ?? PAYMENTS_UNAVAILABLE)
      return null
    }
    return {
      confirmationTokenId: confirmationToken.id,
      label: formatCardLabel(confirmationToken.payment_method_preview?.card),
    }
  }

  async function confirmBooking(values: BookingFormValues): Promise<Booking> {
    if (!stripe || !payment) throw new PaymentError(PAYMENTS_UNAVAILABLE)

    const { start, end } = summarizeBooking(values, professional)
    const result = await createBooking({
      professionalId: professional.id,
      startsAt: start.toISOString(),
      endsAt: end.toISOString(),
      timeZone: getLocalTimeZone(start).id,
      care: toCareDetails(values),
      confirmationTokenId: payment.confirmationTokenId,
    })

    let confirmed = result.booking
    if (result.paymentClientSecret) {
      const { error } = await stripe.handleNextAction({ clientSecret: result.paymentClientSecret })
      if (error) throw new PaymentError(error.message ?? ERROR_MESSAGE)
      confirmed = await syncBookingPayment(result.booking.id)
    }

    void refreshBookings(queryClient)
    return confirmed
  }

  return {
    formik,
    step,
    stepIndex,
    booking,
    paymentLabel: payment?.label ?? null,
    goToStep,
    goBack: () => goToStep(BOOKING_STEPS[stepIndex - 1].step),
  }
}
