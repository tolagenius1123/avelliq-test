import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { CardHeading } from "@/features/professional-dashboard/components/card-heading"
import { formatCompactCurrency } from "@/lib/currency"

import { countBookings, type Report } from "../lib/build-report"
import { SERVICE_LABELS } from "../lib/filter-professionals"
import { formatCount, formatPercent } from "../lib/format"

const NO_BOOKINGS = "No services were booked in this period."
const HEAD_CLASS = "font-normal text-muted-foreground first:pl-5 last:pr-5"

function ShareBar({ share }: { share: number }) {
  return (
    <div className="flex items-center gap-3">
      <div
        aria-hidden="true"
        className="h-1.75 max-w-42 min-w-16 flex-1 overflow-hidden rounded-full bg-background"
      >
        <div className="h-full rounded-full bg-primary" style={{ width: `${share}%` }} />
      </div>
      <span className="text-sm text-muted-foreground tabular-nums">{formatPercent(share)}</span>
    </div>
  )
}

export function ServicePerformanceCard({ report }: { report: Report }) {
  return (
    <DashboardCard className="gap-4 overflow-hidden border-0 pb-0">
      <CardHeading
        title="Service performance"
        action={
          <p className="text-sm leading-[1.3] text-muted-foreground">Ranked by booking volume</p>
        }
      />

      <ol className="flex flex-col divide-y divide-stroke-muted/30 border-t border-stroke-muted/30 @2xl/page:hidden">
        {report.services.length === 0 && (
          <li className="px-5 py-4 text-sm text-muted-foreground">{NO_BOOKINGS}</li>
        )}
        {report.services.map(({ service, bookings, share, grossValue }) => (
          <li key={service} className="flex flex-col gap-2 px-5 py-4 text-sm leading-[1.3]">
            <div className="flex justify-between gap-3 text-ink-strong">
              <span>{SERVICE_LABELS[service]}</span>
              <span className="tabular-nums">{formatCompactCurrency(grossValue)}</span>
            </div>
            <p className="text-muted-foreground">{countBookings(bookings)}</p>
            <ShareBar share={share} />
          </li>
        ))}
      </ol>

      <div className="hidden @2xl/page:block">
        <Table>
          <TableHeader className="bg-background [&_tr]:border-0">
            <TableRow className="h-10 hover:bg-transparent">
              <TableHead className={HEAD_CLASS}>Service</TableHead>
              <TableHead className={`${HEAD_CLASS} w-36 pr-7 text-right`}>Bookings</TableHead>
              <TableHead className={`${HEAD_CLASS} w-72`}>Share of bookings</TableHead>
              <TableHead className={`${HEAD_CLASS} w-56 text-right`}>Gross booking value</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="text-ink-strong">
            {report.services.length === 0 && (
              <TableRow className="h-12.25 border-stroke-muted/30 hover:bg-transparent">
                <TableCell colSpan={4} className="px-5 text-muted-foreground">
                  {NO_BOOKINGS}
                </TableCell>
              </TableRow>
            )}
            {report.services.map(({ service, bookings, share, grossValue }) => (
              <TableRow key={service} className="h-12.25 border-stroke-muted/30">
                <TableCell className="pl-5">{SERVICE_LABELS[service]}</TableCell>
                <TableCell className="pr-7 text-right tabular-nums">
                  {formatCount(bookings)}
                </TableCell>
                <TableCell>
                  <ShareBar share={share} />
                </TableCell>
                <TableCell className="pr-5 text-right tabular-nums">
                  {formatCompactCurrency(grossValue)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="-mt-4 flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-stroke-muted/30 px-5 py-3.5 text-sm leading-[1.3] text-muted-foreground">
        <p>Gross booking value is what clients paid, before refunds.</p>
        <p>Changes compare with {report.comparedWith}</p>
      </div>
    </DashboardCard>
  )
}
