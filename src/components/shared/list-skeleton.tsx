import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

interface ListSkeletonProps {
  rows?: number
  itemClassName?: string
}

export function ListSkeleton({ rows = 4, itemClassName }: ListSkeletonProps) {
  return (
    <ul className="flex flex-col gap-3" aria-busy="true" aria-label="Loading">
      {Array.from({ length: rows }, (_, index) => (
        <li key={index}>
          <Skeleton className={cn("h-28 rounded-[12px] bg-white", itemClassName)} />
        </li>
      ))}
    </ul>
  )
}
