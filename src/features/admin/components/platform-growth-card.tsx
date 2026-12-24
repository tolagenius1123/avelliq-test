"use client"

import { useState } from "react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

import { FilterPills } from "@/components/filter-pills"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Skeleton } from "@/components/ui/skeleton"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { CardHeading } from "@/features/professional-dashboard/components/card-heading"
import { formatCurrency } from "@/lib/currency"

import { CHART_PERIODS } from "../data/overview-options"
import { usePlatformGrowth } from "../hooks/use-admin-queries"
import { formatCompactCount, formatCount, formatGrowthLabel } from "../lib/format"
import type { GrowthPoint, OverviewPeriod } from "../types"
import { OverviewLoadError } from "./overview-load-error"

const CHART_CONFIG = {
  users: { label: "Users", color: "var(--color-success)" },
  bookings: { label: "Bookings", color: "var(--color-warning)" },
  revenue: { label: "Revenue", color: "var(--primary)" },
} satisfies ChartConfig

type Series = keyof typeof CHART_CONFIG

const SERIES = Object.keys(CHART_CONFIG) as Series[]

const formatSeriesValue = (series: Series, value: number) =>
  series === "revenue" ? formatCurrency(value) : formatCount(value)

function describe(data: GrowthPoint[]) {
  const last = data.at(-1)
  if (!last) return ""
  return SERIES.map(
    (series) => `${CHART_CONFIG[series].label} ${formatSeriesValue(series, last[series])}`
  ).join(", ")
}

function GrowthChart({ data, period }: { data: GrowthPoint[]; period: OverviewPeriod }) {
  return (
    <>
      <p className="sr-only">Latest values: {describe(data)}.</p>
      <ChartContainer config={CHART_CONFIG} className="aspect-auto h-60 w-full px-2 @xl/page:h-64">
        <AreaChart
          data={data}
          margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
          accessibilityLayer
        >
          <defs>
            {SERIES.map((series) => (
              <linearGradient key={series} id={`growth-${series}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={`var(--color-${series})`} stopOpacity={0.25} />
                <stop offset="100%" stopColor={`var(--color-${series})`} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="0" className="stroke-black/10" />
          <XAxis
            dataKey="start"
            tickFormatter={(start: string) => formatGrowthLabel(start, period)}
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            fontSize={12}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={40}
            fontSize={10}
            tickFormatter={(value: number) => formatCompactCount(value)}
          />
          <ChartTooltip
            cursor={{ stroke: "var(--support)", strokeDasharray: "4 4" }}
            content={
              <ChartTooltipContent
                labelFormatter={(_, items) => {
                  const start = (items[0]?.payload as GrowthPoint | undefined)?.start
                  return start && formatGrowthLabel(start, period)
                }}
                formatter={(value, name) => (
                  <span className="flex w-full justify-between gap-4">
                    <span className="text-muted-foreground">
                      {CHART_CONFIG[name as Series].label}
                    </span>
                    <span className="font-medium text-foreground">
                      {formatSeriesValue(name as Series, Number(value))}
                    </span>
                  </span>
                )}
              />
            }
          />
          {SERIES.map((series) => (
            <Area
              key={series}
              type="monotone"
              dataKey={series}
              stroke={`var(--color-${series})`}
              strokeWidth={2}
              fill={`url(#growth-${series})`}
            />
          ))}
        </AreaChart>
      </ChartContainer>
    </>
  )
}

export function PlatformGrowthCard() {
  const [period, setPeriod] = useState<OverviewPeriod>("yearly")
  const { data, isError, refetch } = usePlatformGrowth(period)

  return (
    <DashboardCard className="gap-4 rounded-[16px]">
      <CardHeading
        title="Platform Growth"
        action={
          <FilterPills
            label="Growth period"
            options={CHART_PERIODS}
            value={period}
            onChange={setPeriod}
            pillClassName="h-6 rounded-[12px] border-0 bg-linen px-2.5 text-[11px]"
            activePillClassName="bg-support text-white hover:bg-support/90"
          />
        }
      />
      <ul aria-hidden="true" className="flex flex-wrap gap-x-5 gap-y-1 px-(--card-spacing)">
        {SERIES.map((series) => (
          <li key={series} className="flex items-center gap-2.5 text-xs leading-5 text-ink-muted">
            <span
              className="size-2.5 rounded-full"
              style={{ backgroundColor: CHART_CONFIG[series].color }}
            />
            {CHART_CONFIG[series].label}
          </li>
        ))}
      </ul>
      {data ? (
        <GrowthChart data={data} period={period} />
      ) : isError ? (
        <OverviewLoadError subject="platform growth" onRetry={() => void refetch()} />
      ) : (
        <Skeleton className="mx-(--card-spacing) h-60 rounded-[12px] @xl/page:h-64" />
      )}
    </DashboardCard>
  )
}
