import { MapPin } from "lucide-react"
import Image from "next/image"

import checkCircleIcon from "@/assets/icons/check-circle.svg"
import { FindCareButton } from "@/components/shared/find-care-button"
import { StarRating } from "@/components/shared/star-rating"
import { ProfessionalPortrait } from "@/features/professionals/components/professional-portrait"
import { ProfileGallery } from "@/features/professionals/components/profile-gallery"
import { ProfileInterests } from "@/features/professionals/components/profile-interests"

import { MATCH_PROFILE } from "../data/content"

export function MatchProfileCard() {
  const { name, headline, tagline, location, rating, reviewCount, stats, interests, gallery } =
    MATCH_PROFILE

  return (
    <article className="flex flex-col gap-6 rounded-[12px] bg-white p-5 font-inter">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
        <ProfessionalPortrait
          professional={MATCH_PROFILE}
          sizes="111px"
          className="size-27.75 shrink-0 rounded-full"
        />
        <div className="flex w-full min-w-0 flex-1 flex-col items-center gap-2">
          <ul className="flex w-full justify-between gap-2 sm:gap-4">
            {stats.map(({ icon, label }) => (
              <li key={label} className="flex flex-col items-center gap-1.25 text-center">
                <Image src={icon} alt="" width={24} height={24} />
                <span className="text-xs leading-[1.3] text-ink">{label}</span>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1 text-xs leading-[1.3]">
            <StarRating rating={2} starClassName="size-4" decorative />
            <span className="font-medium text-tan">{rating}</span>
            <span className="text-ink-faint">({reviewCount} reviews)</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5 text-sm leading-[1.3] text-ink">
          <h3 className="flex items-center gap-1.75 font-heading text-xl leading-[1.2] font-medium text-ink-strong">
            {name}
            <Image src={checkCircleIcon} alt="Verified" width={16} height={16} />
          </h3>
          <p>{headline}</p>
          <p>{tagline}</p>
          <p className="flex items-center gap-1 text-xs font-medium text-support">
            <MapPin aria-hidden="true" strokeWidth={1.5} className="size-4" />
            {location}
          </p>
        </div>
        <FindCareButton size="pill-sm" className="h-8.25 px-4 font-sans text-xs font-semibold">
          Book Now
        </FindCareButton>
      </div>

      <ProfileInterests interests={interests} itemClassName="max-w-16.5 gap-1.25" />
      <ProfileGallery images={gallery} className="gap-3" itemClassName="aspect-129/144" />
    </article>
  )
}
