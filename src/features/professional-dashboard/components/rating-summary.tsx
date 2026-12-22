import { Star, ThumbsUp, MessageSquareText } from "lucide-react"

import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { StatCard } from "@/features/dashboard/components/stat-card"

import type { RatingSummary as RatingSummaryData } from "@/features/reviews/lib/ratings"

function OverallRatingCard({ average, total }: Pick<RatingSummaryData, "average" | "total">) {
  return (
    <section
      aria-label="Overall rating"
      className="flex items-center gap-5 rounded-[8px] bg-primary p-5 text-primary-foreground"
    >
      <div className="flex flex-col gap-2">
        <p className="flex items-center gap-3">
          <Star aria-hidden="true" className="size-9 fill-current" />
          <span className="font-heading text-4xl leading-none">
            {average ?? "New"}
            {average !== null && <span className="sr-only"> out of 5</span>}
          </span>
        </p>
        <p className="text-base">Overall rating</p>
      </div>
      <p className="border-l border-white/30 pl-5 text-base leading-[1.4]">
        {total === 0
          ? "No client reviews yet"
          : `Based on ${total} client ${total === 1 ? "review" : "reviews"}`}
      </p>
    </section>
  )
}

function RatingBreakdownCard({ breakdown }: Pick<RatingSummaryData, "breakdown">) {
  return (
    <DashboardCard className="gap-3 rounded-[8px] px-5 py-4">
      <h2 className="font-heading text-lg leading-[1.2] font-medium text-ink-strong">
        Rating breakdown
      </h2>
      <ul className="flex flex-col gap-1.5">
        {breakdown.map(({ stars, percent }) => (
          <li key={stars}>
            <Progress
              value={percent}
              className="flex-nowrap items-center gap-2 text-sm [&_[data-slot=progress-indicator]]:bg-star [&_[data-slot=progress-track]]:h-1.5 [&_[data-slot=progress-track]]:bg-background"
            >
              <ProgressLabel className="flex w-12 shrink-0 items-center gap-1 font-normal text-ink-body">
                {stars}
                <Star aria-hidden="true" className="size-3 fill-star text-star" />
                <span className="sr-only">{stars === 1 ? "star" : "stars"}</span>
              </ProgressLabel>
              <ProgressValue className="order-last w-9 shrink-0 text-right text-xs text-ink-body">
                {() => `${percent}%`}
              </ProgressValue>
            </Progress>
          </li>
        ))}
      </ul>
    </DashboardCard>
  )
}

export function RatingSummary({ summary }: { summary: RatingSummaryData }) {
  const { average, total, recommendPercent, breakdown } = summary

  return (
    <section
      aria-label="Rating summary"
      className="grid grid-cols-2 gap-3 @xl/page:gap-5 @5xl/page:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)]"
    >
      <div className="col-span-2 @5xl/page:col-span-1">
        <OverallRatingCard average={average} total={total} />
      </div>
      <StatCard
        icon={ThumbsUp}
        label="Would recommend"
        value={total === 0 ? "–" : `${recommendPercent}%`}
        hint="Rated 4 stars or more"
      />
      <StatCard icon={MessageSquareText} label="Total reviews" value={total} hint="All time" />
      <div className="col-span-2 @5xl/page:col-span-1">
        <RatingBreakdownCard breakdown={breakdown} />
      </div>
    </section>
  )
}
