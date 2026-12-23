import { CloudOff } from "lucide-react"

import { EmptyResults } from "@/components/shared/empty-results"

interface JobsLoadErrorProps {
  onRetry: () => void
  subject?: string
}

export function JobsLoadError({ onRetry, subject = "bookings" }: JobsLoadErrorProps) {
  return (
    <EmptyResults
      icon={CloudOff}
      title={`We couldn't load your ${subject}`}
      description="Check your connection and try again."
      actionLabel="Try again"
      onReset={onRetry}
    />
  )
}
