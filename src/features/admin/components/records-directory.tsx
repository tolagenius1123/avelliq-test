"use client"

import type { ReactNode } from "react"

import { Checkbox } from "@/components/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { OptionSelect } from "@/features/professional-dashboard/components/option-select"
import { cn } from "@/lib/utils"

import type { AdminDirectory } from "../hooks/use-admin-queries"
import { useRowSelection } from "../hooks/use-row-selection"
import { DirectoryResults } from "./directory-results"
import { DIRECTORY_FILTER_SELECT_CLASS, DirectoryToolbar } from "./directory-search"

const CHECKBOX_CLASS = "size-6 border-stroke-muted/30"

export interface RecordColumn<TItem> {
  header: string
  cell: (item: TItem) => ReactNode
  /** Applied to the heading and its cells, for width and alignment. */
  className?: string
  cellClassName?: string
}

interface DirectoryFilterProps<T extends string> {
  label: string
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  className?: string
}

export function DirectoryFilter<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: DirectoryFilterProps<T>) {
  return (
    <OptionSelect
      aria-label={label}
      options={options}
      value={value}
      onValueChange={onChange}
      className={cn(DIRECTORY_FILTER_SELECT_CLASS, className)}
    />
  )
}

interface RecordsDirectoryProps<TFilters extends { query: string }, TItem> {
  directory: AdminDirectory<TFilters, TItem>
  initialFilters: TFilters
  title?: string
  note?: string
  noun: string
  searchLabel: string
  searchPlaceholder: string
  filters: ReactNode
  columns: RecordColumn<TItem>[]
  /** Phones and narrow screens show each record as a card instead of a table row. */
  renderCard: (item: TItem) => ReactNode
  /** Adds a checkbox to every row, naming the record for screen readers. */
  selectionLabel?: (item: TItem) => string
}

export function RecordsDirectory<TFilters extends { query: string }, TItem extends { id: string }>({
  directory,
  initialFilters,
  title,
  note,
  noun,
  searchLabel,
  searchPlaceholder,
  filters,
  columns,
  renderCard,
  selectionLabel,
}: RecordsDirectoryProps<TFilters, TItem>) {
  const { slice, update } = directory
  const selection = useRowSelection(slice?.items.map(({ id }) => id) ?? [])
  const hasFilters = (Object.keys(initialFilters) as (keyof TFilters)[]).some(
    (key) => directory.filters[key] !== initialFilters[key]
  )

  return (
    <DashboardCard
      role="region"
      aria-label={title ?? noun}
      className="gap-0 overflow-hidden rounded-[12px] border-0 py-0"
    >
      {title && (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 pt-4 @2xl/page:px-5">
          <h2 className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
            {title}
          </h2>
          {note && <p className="text-sm leading-[1.3] text-muted-foreground">{note}</p>}
        </div>
      )}

      <DirectoryToolbar
        searchLabel={searchLabel}
        placeholder={searchPlaceholder}
        query={directory.filters.query}
        onQueryChange={(query) => update({ query } as Partial<TFilters>)}
      >
        {filters}
      </DirectoryToolbar>

      <DirectoryResults
        slice={slice}
        noun={noun}
        isError={directory.isError}
        isFetching={directory.isFetching}
        onRetry={directory.refetch}
        hasFilters={hasFilters}
        noMatchesHint="Try a different search or filter."
        onClearFilters={() => update(initialFilters)}
        onPageChange={directory.setPage}
      >
        {(items) => (
          <>
            <ul className="flex flex-col divide-y divide-stroke-muted/30 border-t border-stroke-muted/30 @5xl/page:hidden">
              {items.map((item) => (
                <li key={item.id} className="px-4 py-4">
                  {renderCard(item)}
                </li>
              ))}
            </ul>

            <div className="hidden @5xl/page:block">
              <Table>
                <TableHeader className="bg-background [&_tr]:border-0">
                  <TableRow className="h-11 hover:bg-transparent">
                    {selectionLabel && (
                      <TableHead className="w-14 pl-5">
                        <Checkbox
                          aria-label={`Select all ${noun} on this page`}
                          checked={selection.allOnPageSelected}
                          indeterminate={selection.someOnPageSelected}
                          onCheckedChange={selection.togglePage}
                          className={cn(CHECKBOX_CLASS, "bg-white")}
                        />
                      </TableHead>
                    )}
                    {columns.map(({ header, className }) => (
                      <TableHead
                        key={header}
                        className={cn(
                          "font-normal text-muted-foreground first:pl-5 last:pr-5",
                          className
                        )}
                      >
                        {header}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => (
                    <TableRow
                      key={item.id}
                      data-state={selection.isSelected(item.id) ? "selected" : undefined}
                      className="h-13 border-stroke-muted/30"
                    >
                      {selectionLabel && (
                        <TableCell className="pl-5">
                          <Checkbox
                            aria-label={`Select ${selectionLabel(item)}`}
                            checked={selection.isSelected(item.id)}
                            onCheckedChange={(checked) => selection.toggle([item.id], checked)}
                            className={CHECKBOX_CLASS}
                          />
                        </TableCell>
                      )}
                      {columns.map(({ header, cell, className, cellClassName }) => (
                        <TableCell
                          key={header}
                          className={cn(
                            "text-ink-strong first:pl-5 last:pr-5",
                            className,
                            cellClassName
                          )}
                        >
                          {cell(item)}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </>
        )}
      </DirectoryResults>
    </DashboardCard>
  )
}
