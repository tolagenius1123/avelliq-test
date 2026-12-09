"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface FilterPillsProps<T extends string> {
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  label: string
  className?: string
  pillClassName?: string
  activePillClassName?: string
}

/** A single-choice row of pill toggles that scrolls sideways when it runs out of room. */
export function FilterPills<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
  pillClassName,
  activePillClassName,
}: FilterPillsProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("no-scrollbar flex gap-2 overflow-x-auto", className)}
    >
      {options.map((option) => {
        const isActive = option.value === value

        return (
          <Button
            key={option.value}
            variant={isActive ? "default" : "outline-primary"}
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              "h-8 shrink-0 rounded-full px-3.5 text-xs font-normal",
              !isActive && "border-stroke text-ink-body",
              pillClassName,
              isActive && activePillClassName
            )}
          >
            {option.label}
          </Button>
        )
      })}
    </div>
  )
}
