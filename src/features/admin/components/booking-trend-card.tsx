"use client"

import { Area, CartesianGrid, ComposedChart, Line, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { CardHeading } from "@/features/professional-dashboard/components/card-heading"

import type { Report } from "../lib/build-report"

const CHART_CONFIG = {
  current: { label: "Current period", color: "var(--primary)" },
  prior: { label: "Prior period", color: "var(--color-tan)" },
} satisfies ChartConfig

const AXIS_STEP = 100
const DOT_RADIUS = 4
const PEAK_DOT_RADIUS = 5

interface DotProps {
  cx?: number
  cy?: number
  index?: number
  value?: number | number[]
}

/** Only the peak carries a printed value; the tooltip covers the other points. */
function TrendDot({
  cx,
  cy,
  index,
  peakIndex,
  peakValue,
}: DotProps & {
  peakIndex: number
  peakValue: number
}) {
  if (cx === undefined || cy === undefined) return null
  const isPeak = index === peakIndex

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={isPeak ? PEAK_DOT_RADIUS : DOT_RADIUS}
        fill="var(--primary)"
        stroke="var(--card)"
        strokeWidth={2}
      />
      {isPeak && (
        <text
          x={cx}
          y={cy - 12}
          textAnchor="middle"
          fontSize={14}
          fill="var(--color-ink-strong)"
          stroke="none"
        >
          {peakValue}
        </text>
      )}
    </g>
  )
}

function TrendLegend() {
  return (
    <ul
      aria-hidden="true"
      className="flex flex-wrap gap-x-4 gap-y-1 text-sm leading-[1.3] text-muted-foreground"
    >
      <li className="flex items-center gap-2">
        <span className="h-0.75 w-4 rounded-full bg-primary" />
        {CHART_CONFIG.current.label}
      </li>
      <li className="flex items-center gap-2">
        <span className="w-4 border-t-2 border-dashed border-tan" />
        {CHART_CONFIG.prior.label}
      </li>
    </ul>
  )
}

export function BookingTrendCard({ report }: { report: Report }) {
  const { trend, peak, daysPerBucket } = report
  const highest = Math.max(...trend.flatMap(({ current, prior }) => [current, prior]))
  const axisMax = Math.ceil(highest / AXIS_STEP) * AXIS_STEP
  const ticks = Array.from({ length: axisMax / AXIS_STEP + 1 }, (_, index) => index * AXIS_STEP)

  return (
    <DashboardCard className="gap-3.5 border-0">
      <div className="flex flex-col gap-1">
        <CardHeading title="Booking trend" />
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-(--card-spacing)">
          <p className="text-sm leading-[1.3] text-muted-foreground">
            Booking volume by {daysPerBucket}-day period
          </p>
          <TrendLegend />
        </div>
      </div>

      <table className="sr-only">
        <caption>Booking volume by {daysPerBucket}-day period</caption>
        <thead>
          <tr>
            <th scope="col">Period starting</th>
            <th scope="col">{CHART_CONFIG.current.label}</th>
            <th scope="col">{CHART_CONFIG.prior.label}</th>
          </tr>
        </thead>
        <tbody>
          {trend.map(({ label, current, prior }) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{current}</td>
              <td>{prior}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <ChartContainer config={CHART_CONFIG} className="aspect-auto h-57.5 w-full px-2">
        <ComposedChart
          data={trend}
          margin={{ top: 24, right: 24, left: 0, bottom: 0 }}
          accessibilityLayer
        >
          <CartesianGrid vertical={false} className="stroke-black/10" />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            fontSize={12}
            padding={{ left: 24, right: 24 }}
          />
          <YAxis
            domain={[0, axisMax]}
            ticks={ticks}
            tickLine={false}
            axisLine={false}
            width={44}
            fontSize={12}
          />
          <ChartTooltip
            cursor={{ stroke: "var(--color-stroke)" }}
            content={<ChartTooltipContent indicator="line" />}
          />
          <Line
            dataKey="prior"
            type="linear"
            stroke="var(--color-prior)"
            strokeWidth={2}
            strokeDasharray="6 4"
            dot={false}
            isAnimationActive={false}
          />
          <Area
            dataKey="current"
            type="linear"
            stroke="var(--color-current)"
            strokeWidth={2}
            fill="var(--color-current)"
            fillOpacity={0.07}
            isAnimationActive={false}
            dot={({ key, ...props }) => (
              <TrendDot
                key={key}
                {...props}
                peakIndex={peak.index}
                peakValue={trend[peak.index].current}
              />
            )}
          />
        </ComposedChart>
      </ChartContainer>

      <p className="mx-(--card-spacing) flex flex-wrap gap-x-2.5 gap-y-1 rounded-[8px] bg-background px-3.5 py-2.5 text-sm leading-[1.3]">
        <span className="text-ink-strong">Peak period: {peak.label}</span>
        <span className="text-muted-foreground">{peak.summary}</span>
      </p>
    </DashboardCard>
  )
}
