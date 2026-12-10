import { CloudOff } from "lucide-react"

import { EmptyResults } from "@/components/shared/empty-results"

export function JobsLoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <EmptyResults
      icon={CloudOff}
      title="We couldn't load your bookings"
      description="Check your connection and try again."
      actionLabel="Try again"
      onReset={onRetry}
    />
  )
}
