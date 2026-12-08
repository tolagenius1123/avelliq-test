import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"

export function ProfileCompletionProgress({ percent }: { percent: number }) {
  return (
    <Progress
      value={percent}
      className="flex-nowrap items-center gap-3 [&_[data-slot=progress-track]]:h-2 [&_[data-slot=progress-track]]:bg-white"
    >
      <ProgressLabel className="sr-only">Profile completion</ProgressLabel>
      <ProgressValue className="order-first ml-0 text-base font-semibold text-ink-strong" />
    </Progress>
  )
}
