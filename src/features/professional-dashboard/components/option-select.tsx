"use client"

import type { LucideIcon } from "lucide-react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

interface OptionSelectProps<T extends string> {
  options: readonly { value: T; label: string }[]
  value: T
  onValueChange: (value: T) => void
  className?: string
  icon?: LucideIcon
  "aria-label": string
}

export function OptionSelect<T extends string>({
  options,
  value,
  onValueChange,
  className,
  icon: Icon,
  "aria-label": ariaLabel,
}: OptionSelectProps<T>) {
  return (
    <Select
      items={options}
      value={value}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next)
      }}
    >
      <SelectTrigger
        aria-label={ariaLabel}
        className={cn("h-9 min-w-32 border-stroke text-sm", className)}
      >
        {Icon && <Icon aria-hidden="true" strokeWidth={1.5} className="size-5 text-ink-body" />}
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end" alignItemWithTrigger={false}>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value} className="py-2">
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
