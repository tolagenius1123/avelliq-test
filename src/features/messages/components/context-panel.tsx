import { Shield } from "lucide-react"
import type { ReactNode } from "react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const CONTEXT_ACTION_CLASS = cn(
  buttonVariants({ variant: "ghost" }),
  "h-10 w-full rounded-full border-stroke bg-white font-normal text-primary"
)

/** Shown beside a conversation on wide screens, with the booking it is about. */
export function ContextPanel({ children }: { children: ReactNode }) {
  return (
    <aside
      aria-label="Linked booking"
      className="hidden min-h-0 flex-col justify-between gap-6 overflow-y-auto rounded-[16px] bg-white p-5 text-sm leading-[1.3] @5xl/page:flex"
    >
      <div className="flex flex-col gap-3.5">
        <h2 className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
          Linked booking
        </h2>
        {children}
      </div>
      <div className="flex flex-col items-center gap-2 rounded-[12px] bg-background p-3 text-center">
        <Shield aria-hidden="true" strokeWidth={1.5} className="size-6 text-support" />
        <p className="font-heading text-xl leading-[1.2] font-medium text-support">
          A little peace of mind
        </p>
        <p className="text-muted-foreground">
          Keep care details and conversations together on Avelliq.
        </p>
      </div>
    </aside>
  )
}
