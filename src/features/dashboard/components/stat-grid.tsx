import { Skeleton } from "@/components/ui/skeleton"

import type { DashboardStat } from "../types"
import { StatCard } from "./stat-card"

const STAT_COUNT = 4

interface StatGridProps {
  stats: DashboardStat[] | null
  "aria-label": string
}

export function StatGrid({ stats, "aria-label": ariaLabel }: StatGridProps) {
  return (
    <section aria-label={ariaLabel}>
      <ul className="grid grid-cols-2 gap-3 @xl:gap-5 @5xl:grid-cols-4">
        {stats
          ? stats.map((stat) => (
              <li key={stat.label}>
                <StatCard {...stat} />
              </li>
            ))
          : Array.from({ length: STAT_COUNT }, (_, index) => (
              <li key={index}>
                <Skeleton className="h-28.75 rounded-[8px] bg-white" />
              </li>
            ))}
      </ul>
    </section>
  )
}
