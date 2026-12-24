"use client"

import { UserRoundCheck } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { ROUTES } from "@/config/site"
import { cn } from "@/lib/utils"

import { useMyListing } from "../hooks/use-my-listing"
import { describeListingStatus } from "../lib/listing-status"
import { ProfileCompletionProgress } from "./profile-completion-progress"

export function ProfileCompletionCard() {
  const { data: listing } = useMyListing()
  const completion = listing?.completion

  if (completion?.isListed && completion.percent === 100) return null

  const status = listing && describeListingStatus(listing)

  return (
    <section
      aria-labelledby="profile-completion-title"
      className="flex flex-col gap-4 rounded-[16px] bg-leaf-soft p-5"
    >
      <h2
        id="profile-completion-title"
        className="flex items-center gap-3 text-base font-medium text-ink-strong"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <UserRoundCheck aria-hidden="true" strokeWidth={1.5} className="size-5" />
        </span>
        {status && completion?.percent === 100 ? status.title : "Complete Your Profile"}
      </h2>
      {completion && status ? (
        <>
          <ProfileCompletionProgress percent={completion.percent} />
          <p className="text-sm text-ink-body">
            {status.description}
            {completion.nextStep && ` Next: ${completion.nextStep.toLowerCase()}.`}
          </p>
        </>
      ) : (
        <Skeleton className="h-12 rounded-[8px] bg-white" />
      )}
      <Link
        href={ROUTES.professionalProfile}
        className={cn(buttonVariants({ size: "pill-sm" }), "font-normal")}
      >
        Update Profile
      </Link>
    </section>
  )
}
