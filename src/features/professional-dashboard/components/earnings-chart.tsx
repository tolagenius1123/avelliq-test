"use client"

import { useState } from "react"
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { formatCompactCurrency, formatCurrency } from "@/lib/currency"

import { CHART_RANGES, toChartSeries, type ChartRange } from "../lib/earnings"
import type { MonthlyEarningsTotals } from "../types"
import { CardHeading } from "./card-heading"
import { OptionSelect } from "./option-select"

const CHART_CONFIG = {
  amount: { label: "Earnings", color: "var(--primary)" },
} satisfies ChartConfig

interface EarningsChartProps {
  months: MonthlyEarningsTotals[]
  now: Date
}

export function EarningsChart({ months, now }: EarningsChartProps) {
  const [range, setRange] = useState<ChartRange>("this-year")
  const data = toChartSeries(months, range, now)
  const total = data.reduce((sum, { amount }) => sum + (amount ?? 0), 0)

  return (
    <DashboardCard className="gap-4 rounded-[16px] [--card-spacing:--spacing(5)] @xl/page:[--card-spacing:--spacing(6)]">
      <CardHeading
        title="Earning Overview"
        action={
          <OptionSelect
            aria-label="Chart period"
            options={CHART_RANGES}
            value={range}
            onValueChange={setRange}
          />
        }
      />
      <p className="sr-only">
        Monthly earnings for{" "}
        {CHART_RANGES.find(({ value }) => value === range)?.label.toLowerCase()},{" "}
        {formatCurrency(total)} in total.
      </p>
      <ChartContainer config={CHART_CONFIG} className="aspect-auto h-64 w-full px-2 @xl/page:h-72">
        <LineChart
          data={data}
          margin={{ top: 12, right: 16, left: 4, bottom: 0 }}
          accessibilityLayer
        >
          <CartesianGrid vertical={false} strokeDasharray="0" className="stroke-stroke/50" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={10} fontSize={11} />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={52}
            fontSize={11}
            tickFormatter={(value: number) => formatCompactCurrency(value)}
          />
          <ChartTooltip
            cursor={{ stroke: "var(--support)", strokeDasharray: "4 4" }}
            content={
              <ChartTooltipContent
                hideIndicator
                formatter={(value) => formatCurrency(Number(value))}
              />
            }
          />
          <Line
            type="monotone"
            dataKey="amount"
            stroke="var(--color-amount)"
            strokeWidth={2}
            dot={false}
            activeDot={{
              r: 5,
              fill: "var(--support)",
              stroke: "white",
              strokeWidth: 2,
            }}
          />
        </LineChart>
      </ChartContainer>
    </DashboardCard>
  )
}
