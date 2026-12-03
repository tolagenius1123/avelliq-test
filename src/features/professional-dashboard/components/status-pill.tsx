import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export type StatusTone = "positive" | "neutral" | "negative" | "muted"

const TONE_CLASS: Record<StatusTone, string> = {
  positive: "bg-mint text-primary",
  neutral: "bg-background text-primary",
  negative: "border-error bg-white text-error",
  muted: "bg-muted text-muted-foreground",
}

interface StatusPillProps {
  label: string
  tone: StatusTone
  className?: string
}

export function StatusPill({ label, tone, className }: StatusPillProps) {
  return (
    <Badge
      className={cn("h-7.5 px-3.5 text-sm leading-[1.3] font-normal", TONE_CLASS[tone], className)}
    >
      {label}
    </Badge>
  )
}
