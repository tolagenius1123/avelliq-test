import { CloudOff } from "lucide-react"

import { EmptyResults } from "@/components/shared/empty-results"

interface OverviewLoadErrorProps {
  subject: string
  onRetry: () => void
}

export function OverviewLoadError({ subject, onRetry }: OverviewLoadErrorProps) {
  return (
    <EmptyResults
      icon={CloudOff}
      title={`We couldn't load ${subject}`}
      description="Check your connection and try again."
      actionLabel="Try again"
      onReset={onRetry}
    />
  )
}
