import type { LucideIcon } from "lucide-react"

interface EmptyStateProps {
  icon: LucideIcon
  message: string
}

export function EmptyState({ icon: Icon, message }: EmptyStateProps) {
  return (
    <div
      role="status"
      className="flex flex-col items-center gap-3 rounded-[16px] border-[0.5px] border-stroke bg-white px-5 py-14 text-center"
    >
      <Icon aria-hidden="true" strokeWidth={1.5} className="size-8 text-primary" />
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  )
}
