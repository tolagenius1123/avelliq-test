import { formatCentralDate, formatCentralDateTime, formatCentralTime } from "../lib/format"

const FORMATS = {
  date: formatCentralDate,
  time: formatCentralTime,
  "date-time": formatCentralDateTime,
}

export function CentralTime({
  date,
  show,
  className,
}: {
  date: Date
  show: keyof typeof FORMATS
  className?: string
}) {
  return (
    <time dateTime={date.toISOString()} className={className}>
      {FORMATS[show](date)}
    </time>
  )
}
