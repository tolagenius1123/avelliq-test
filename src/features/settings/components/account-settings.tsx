"use client"

import { Info } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { ROUTES } from "@/config/site"
import { useAuthenticatedUser } from "@/features/auth/hooks/use-auth-queries"
import { useMyListing } from "@/features/professional-dashboard/hooks/use-my-listing"
import { describeListingStatus } from "@/features/professional-dashboard/lib/listing-status"
import type { ProfessionalListing } from "@/features/professional-dashboard/types"
import { ProfileDetails } from "@/features/professionals/components/profile-details"
import { getCategoryLabel } from "@/features/professionals/data/categories"
import type { CareCategorySlug, Professional } from "@/features/professionals/types"
import { useRatingSummary } from "@/features/reviews/hooks/use-received-reviews"
import type { RatingSummary } from "@/features/reviews/lib/ratings"
import { cn } from "@/lib/utils"

import type { SettingsSectionCopy } from "../types"
import { SettingsPanel } from "./settings-parts"

function toPreview(
  id: string,
  listing: ProfessionalListing,
  serviceCategory: CareCategorySlug,
  ratings: RatingSummary | undefined
): Professional {
  const { firstName, lastName, headline, tagline, about, likes, dislikes, pitch } = listing

  return {
    id,
    name: `${firstName} ${lastName}`,
    shortName: firstName,
    category: serviceCategory,
    careType: listing.careType ?? "",
    role: listing.roleTitle || getCategoryLabel(serviceCategory),
    hourlyRate: listing.hourlyRate ?? 0,
    experienceYears: listing.experienceYears ?? 0,
    rating: ratings?.average ?? null,
    reviewCount: ratings?.total ?? 0,
    area: listing.serviceArea,
    distanceMiles: null,
    isVerified: listing.isVerified,
    isBackgroundChecked: listing.isBackgroundChecked,
    availableDays: listing.availableDays,
    profile: {
      headline,
      tagline,
      about,
      likes,
      dislikes,
      pitch,
      interests: [],
      gallery: [],
    },
  }
}

const editProfileLink = (
  <Link
    href={ROUTES.professionalProfile}
    className={cn(buttonVariants(), "h-10 rounded-full px-8 text-base font-normal")}
  >
    Edit profile
  </Link>
)

export function AccountSettings({ section }: { section: SettingsSectionCopy }) {
  const { id } = useAuthenticatedUser()
  const { data: listing } = useMyListing()
  const { data: ratings } = useRatingSummary()

  return (
    <SettingsPanel title="My profile" description={section.description} action={editProfileLink}>
      {listing ? (
        <div className="flex flex-col gap-5">
          {!listing.completion.isListed && (
            <p className="flex items-start gap-2.5 rounded-[12px] bg-warning/10 px-4 py-3 text-sm leading-[1.3] text-warning">
              <Info aria-hidden="true" strokeWidth={1.5} className="size-5 shrink-0" />
              {describeListingStatus(listing).description}
            </p>
          )}
          {listing.serviceCategory && (
            <ProfileDetails
              professional={toPreview(id, listing, listing.serviceCategory, ratings)}
              actions={null}
            />
          )}
        </div>
      ) : (
        <Skeleton className="h-150 rounded-[12px]" />
      )}
    </SettingsPanel>
  )
}
