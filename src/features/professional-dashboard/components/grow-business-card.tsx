import Image from "next/image"
import Link from "next/link"

import leaf from "@/assets/images/professional-dashboard/leaf.svg"
import { buttonVariants } from "@/components/ui/button"
import { ROUTES } from "@/config/site"
import { cn } from "@/lib/utils"

export function GrowBusinessCard({ className }: { className?: string }) {
  return (
    <section
      aria-labelledby="grow-business-title"
      className={cn(
        "relative isolate flex flex-col items-start gap-5 overflow-hidden rounded-[16px] bg-sage p-5 @2xl/page:flex-row @2xl/page:items-center @2xl/page:justify-between",
        className
      )}
    >
      <Image
        src={leaf}
        alt=""
        aria-hidden="true"
        className="absolute -top-6 -right-10 -z-10 w-32 rotate-[74deg] opacity-30 @2xl/page:w-50 @2xl/page:opacity-90"
      />
      <div className="flex max-w-78 flex-col gap-3.5">
        <h2 id="grow-business-title" className="font-heading text-xl leading-[1.2] text-ink-strong">
          Grow Your Care Business
        </h2>
        <p className="text-base leading-[1.4] text-ink-strong">
          Get more bookings and increase your visibility on Avelliq
        </p>
      </div>
      <Link
        href={ROUTES.professionalCareRequests}
        className={cn(
          buttonVariants({ size: "pill" }),
          "h-11 shrink-0 bg-support text-base font-normal hover:bg-support/90"
        )}
      >
        View Requests
      </Link>
    </section>
  )
}
