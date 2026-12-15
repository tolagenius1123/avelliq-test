import { Search } from "lucide-react"
import type { ReactNode } from "react"

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

export const DIRECTORY_FILTER_SELECT_CLASS =
  "w-full min-w-0 rounded-full border-stroke-muted px-4 text-base text-ink-strong data-[size=default]:h-12 @2xl/page:w-43.5"

interface DirectoryToolbarProps {
  query: string
  onQueryChange: (query: string) => void
  searchLabel: string
  placeholder?: string
  children: ReactNode
}

export function DirectoryToolbar({
  query,
  onQueryChange,
  searchLabel,
  placeholder = "Search by name or email",
  children,
}: DirectoryToolbarProps) {
  return (
    <div
      role="search"
      className="flex flex-col gap-3 p-4 @2xl/page:flex-row @2xl/page:flex-wrap @2xl/page:items-center @2xl/page:px-5"
    >
      <InputGroup className="h-12 rounded-full border-0 bg-linen px-2 @2xl/page:w-85">
        <InputGroupAddon>
          <Search aria-hidden="true" strokeWidth={1.5} className="size-6 text-ink-body" />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          aria-label={searchLabel}
          placeholder={placeholder}
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          className="text-base placeholder:text-ink-body md:text-base"
        />
      </InputGroup>
      <div className="grid grid-cols-2 gap-3 @2xl/page:flex">{children}</div>
    </div>
  )
}
