"use client"

import { Autocomplete } from "@base-ui/react"
import Link from "next/link"
import { useMemo, useRef, useState } from "react"

import {
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
} from "@/components/ui/combobox"
import { useAuthenticatedUser } from "@/features/auth/hooks/use-auth-queries"
import {
  DashboardSearch,
  DashboardSearchInput,
} from "@/features/dashboard/components/dashboard-search"
import { getApiErrorMessage } from "@/lib/api/api-client"

import { MAX_QUERY_LENGTH, MIN_QUERY_LENGTH, useGlobalSearch } from "../hooks/use-global-search"
import { toResultGroups } from "../lib/result-groups"
import type { SearchResultGroup, SearchResultItem } from "../types"

const PLACEHOLDERS = {
  CLIENT: "Search professionals, bookings...",
  PROFESSIONAL: "Search bookings, clients...",
}

export function GlobalSearch() {
  const { role } = useAuthenticatedUser()
  const [query, setQuery] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const anchorRef = useRef<HTMLFormElement>(null)
  const { data, error, isPlaceholderData } = useGlobalSearch(query)
  const groups = useMemo(
    () => (data && !error ? toResultGroups(data, role) : []),
    [data, error, role]
  )

  const status = error
    ? getApiErrorMessage(error, "We couldn't search right now. Please try again.")
    : (!data || (isPlaceholderData && groups.length === 0)) && "Searching..."

  const closeAndClear = () => {
    setIsOpen(false)
    setQuery("")
  }

  return (
    <Autocomplete.Root
      items={groups}
      mode="none"
      value={query}
      onValueChange={(value, { reason }) => {
        if (reason !== "item-press") setQuery(value)
      }}
      itemToStringValue={({ title }: SearchResultItem) => title}
      open={isOpen && query.trim().length >= MIN_QUERY_LENGTH}
      onOpenChange={setIsOpen}
      openOnInputClick
    >
      <DashboardSearch
        ref={anchorRef}
        onSubmit={(event) => event.preventDefault()}
        input={
          <Autocomplete.Input
            render={<DashboardSearchInput />}
            maxLength={MAX_QUERY_LENGTH}
            placeholder={role === "PROFESSIONAL" ? PLACEHOLDERS.PROFESSIONAL : PLACEHOLDERS.CLIENT}
          />
        }
      />
      <ComboboxContent
        anchor={anchorRef}
        className="data-[chips=true]:min-w-[max(var(--anchor-width),20rem)]"
      >
        <Autocomplete.Status className="px-4 py-3 text-sm text-muted-foreground empty:hidden">
          {status || null}
        </Autocomplete.Status>
        <ComboboxEmpty className="px-4 py-3 empty:hidden">
          {status ? null : "No matches found. Try a name, a service or a booking number."}
        </ComboboxEmpty>
        <ComboboxList className="max-h-[min(26rem,var(--available-height))]">
          {({ label, icon: Icon, items }: SearchResultGroup) => (
            <ComboboxGroup key={label} items={items}>
              <ComboboxLabel>{label}</ComboboxLabel>
              <ComboboxCollection>
                {(item: SearchResultItem) => (
                  <ComboboxItem
                    key={item.key}
                    value={item}
                    onClick={closeAndClear}
                    render={<Link href={item.href} />}
                    className="cursor-pointer gap-3 py-2 pr-2"
                  >
                    <Icon aria-hidden="true" strokeWidth={1.5} className="size-5 text-primary" />
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate font-medium text-ink-strong">{item.title}</span>
                      <span className="truncate text-xs text-muted-foreground">
                        {item.description}
                      </span>
                    </span>
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Autocomplete.Root>
  )
}
