"use client"

import Image from "next/image"
import Link from "next/link"

import wave from "@/assets/images/dashboard/wave.png"
import housekeeper from "@/assets/images/professional-dashboard/housekeeper.png"
import livingRoom from "@/assets/images/professional-dashboard/living-room.jpg"
import { Skeleton } from "@/components/ui/skeleton"
import { buttonVariants } from "@/components/ui/button"
import { ROUTES } from "@/config/site"
import { useAuthenticatedUser } from "@/features/auth/hooks/use-auth-queries"
import { useNow } from "@/hooks/use-now"
import { getDayPeriod } from "@/lib/date"
import { cn, getFirstName } from "@/lib/utils"

export function ProfessionalWelcomeBanner() {
  const now = useNow()
  const { displayName } = useAuthenticatedUser()

  return (
    <section className="relative isolate overflow-hidden rounded-[16px] bg-linen @3xl/page:min-h-53">
      <Image
        src={livingRoom}
        alt=""
        fill
        sizes="(min-width: 1280px) 860px, 100vw"
        className="-z-20 object-cover object-[50%_60%]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-linen from-45% to-linen/60 @3xl/page:from-55% @3xl/page:to-white/5" />
      <Image
        src={housekeeper}
        alt=""
        sizes="216px"
        className="absolute top-0 right-[5%] -z-10 hidden h-[120%] w-auto @3xl/page:block"
      />
      <div className="flex max-w-113 flex-col items-start gap-6 p-6 @3xl/page:p-8">
        <div className="flex flex-col gap-3.5">
          <h1 className="font-heading text-[26px] leading-[1.2] font-semibold text-primary @2xl/page:text-[32px]">
            {now ? (
              <>
                Good {getDayPeriod(now)}, {getFirstName(displayName)}{" "}
                <Image src={wave} alt="" className="inline-block size-7 align-[-0.1em]" />
              </>
            ) : (
              <>
                <span className="sr-only">Welcome, {getFirstName(displayName)}</span>
                <Skeleton className="h-[1.2em] w-75 max-w-full" />
              </>
            )}
          </h1>
          <p className="text-base leading-[1.4] text-ink-body">
            Here&apos;s what&apos;s happening on your care schedule today.
          </p>
        </div>
        <Link
          href={ROUTES.professionalCareRequests}
          className={cn(buttonVariants({ size: "pill-lg" }), "font-normal")}
        >
          View Requests
        </Link>
      </div>
    </section>
  )
}
