"use client"

import { Elements } from "@stripe/react-stripe-js"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { ROUTES } from "@/config/site"
import { SERVICE_FEE } from "@/features/bookings/lib/pricing"
import { useClientProfile } from "@/features/client-profile/hooks/use-client-profile"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { useProfessionalListing } from "@/features/find-care/hooks/use-professional-listing"
import { useUnavailableTimes } from "@/features/find-care/hooks/use-unavailable-times"
import { useNow } from "@/hooks/use-now"

import { createElementsOptions, stripePromise } from "../lib/stripe"
import { BookingWizard } from "./booking-wizard"

const ELEMENTS_OPTIONS = createElementsOptions(SERVICE_FEE)

export function BookingFlow({ professionalId }: { professionalId: string }) {
  const now = useNow()
  const { data: professional, isError, isLoading } = useProfessionalListing(professionalId)
  const { data: blockedTimes = [], isPending: isBlockedPending } = useUnavailableTimes(
    professional?.id
  )
  const { data: contact, isPending: isContactPending } = useClientProfile()

  if (professional && now && !isContactPending && !isBlockedPending) {
    return (
      <Elements stripe={stripePromise} options={ELEMENTS_OPTIONS}>
        <BookingWizard
          professional={professional}
          today={now}
          blockedTimes={blockedTimes}
          contact={contact}
        />
      </Elements>
    )
  }

  if (isError || (!isLoading && !professional)) {
    return (
      <DashboardPageHeader
        title="This professional isn't available"
        description="Their profile may have changed. Find someone else who fits your needs."
        action={
          <Link href={ROUTES.findCare} className={buttonVariants({ size: "pill-lg" })}>
            Back to Find Care
          </Link>
        }
      />
    )
  }

  return (
    <>
      <Skeleton className="h-17 max-w-120 bg-white" />
      <Skeleton className="h-15 rounded-[12px] bg-white" />
      <Skeleton className="h-150 rounded-[16px] bg-white" />
    </>
  )
}
