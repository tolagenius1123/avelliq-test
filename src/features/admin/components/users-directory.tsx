"use client"

import { Search } from "lucide-react"
import { useState } from "react"

import { EmptyResults } from "@/components/shared/empty-results"
import { ListFooter } from "@/components/shared/list-footer"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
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
import { useFilteredList } from "@/hooks/use-filtered-list"
import { useNow } from "@/hooks/use-now"
import { formatShortDate } from "@/lib/date"

import {
  filterUsers,
  hasActiveFilters,
  INITIAL_USER_FILTERS,
  JOINED_OPTIONS,
  STATUS_OPTIONS,
} from "../lib/filter-users"
import type { AdminUser } from "../types"
import { UserActionsMenu } from "./user-actions-menu"
import { UserStatusBadge, UserTypeBadge } from "./user-badges"

const USERS_PAGE_SIZE = 8
const FILTER_SELECT_CLASS =
  "h-12 w-full min-w-0 rounded-full border-stroke-muted px-4 text-base text-ink-strong @2xl/page:w-43.5"

interface UsersDirectoryProps {
  users: AdminUser[]
  onViewDetails: (user: AdminUser) => void
}

function UserNameButton({
  user,
  onViewDetails,
}: { user: AdminUser } & Pick<UsersDirectoryProps, "onViewDetails">) {
  return (
    <Button
      variant="link"
      onClick={() => onViewDetails(user)}
      className="h-auto justify-start p-0 text-left text-sm font-normal text-ink-strong"
    >
      {user.name}
    </Button>
  )
}

export function UsersDirectory({ users, onViewDetails }: UsersDirectoryProps) {
  const now = useNow()
  const { filters, update, setPage, slice } = useFilteredList({
    items: users,
    initialFilters: INITIAL_USER_FILTERS,
    pageSize: USERS_PAGE_SIZE,
    filter: (items, current) => filterUsers(items, current, now),
  })
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set())

  const pageIds = slice.items.map(({ id }) => id)
  const selectedOnPage = pageIds.filter((id) => selected.has(id)).length
  const allOnPageSelected = pageIds.length > 0 && selectedOnPage === pageIds.length

  const toggle = (ids: string[], checked: boolean) =>
    setSelected((current) => {
      const next = new Set(current)
      ids.forEach((id) => (checked ? next.add(id) : next.delete(id)))
      return next
    })

  return (
    <DashboardCard className="gap-0 overflow-hidden rounded-[12px] border-0 py-0">
      <div
        role="search"
        className="flex flex-col gap-3 p-4 @2xl/page:flex-row @2xl/page:flex-wrap @2xl/page:p-5"
      >
        <InputGroup className="h-14 rounded-full border-0 bg-linen px-2 @2xl/page:w-85">
          <InputGroupAddon>
            <Search aria-hidden="true" strokeWidth={1.5} className="size-6 text-ink-body" />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            aria-label="Search users by name or email"
            placeholder="Search by name or email"
            value={filters.query}
            onChange={(event) => update({ query: event.target.value })}
            className="text-base placeholder:text-ink-body"
          />
        </InputGroup>
        <div className="grid grid-cols-2 gap-3 @2xl/page:flex">
          <OptionSelect
            aria-label="Filter by status"
            options={STATUS_OPTIONS}
            value={filters.status}
            onValueChange={(status) => update({ status })}
            className={FILTER_SELECT_CLASS}
          />
          <OptionSelect
            aria-label="Filter by date joined"
            options={JOINED_OPTIONS}
            value={filters.joined}
            onValueChange={(joined) => update({ joined })}
            className={FILTER_SELECT_CLASS}
          />
        </div>
      </div>

      {slice.total === 0 ? (
        <div className="px-4 pb-5 @2xl/page:px-5">
          <EmptyResults
            title="No users found"
            description="Try a different name, email or filter."
            actionLabel={hasActiveFilters(filters) ? "Clear filters" : undefined}
            onReset={() => update(INITIAL_USER_FILTERS)}
          />
        </div>
      ) : (
        <>
          <ul className="flex flex-col divide-y divide-stroke-muted/30 border-t border-stroke-muted/30 @4xl/page:hidden">
            {slice.items.map((user) => (
              <li key={user.id} className="flex items-start gap-3 px-4 py-4">
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <UserNameButton user={user} onViewDetails={onViewDetails} />
                  <p className="truncate text-sm text-muted-foreground">{user.email}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <UserTypeBadge type={user.type} />
                    <UserStatusBadge status={user.status} />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Joined{" "}
                    <time dateTime={user.joinedAt.toISOString()}>
                      {formatShortDate(user.joinedAt)}
                    </time>
                  </p>
                </div>
                <UserActionsMenu user={user} onViewDetails={onViewDetails} />
              </li>
            ))}
          </ul>

          <div className="hidden @4xl/page:block">
            <Table>
              <TableHeader className="bg-background [&_tr]:border-0">
                <TableRow className="h-12 hover:bg-transparent">
                  <TableHead className="w-14 pl-5">
                    <Checkbox
                      aria-label="Select all users on this page"
                      checked={allOnPageSelected}
                      indeterminate={selectedOnPage > 0 && !allOnPageSelected}
                      onCheckedChange={(checked) => toggle(pageIds, checked)}
                      className="size-6 border-stroke-muted/30 bg-white"
                    />
                  </TableHead>
                  {["User", "Email", "User type", "Date joined", "Status"].map((column) => (
                    <TableHead key={column} className="font-normal text-muted-foreground">
                      {column}
                    </TableHead>
                  ))}
                  <TableHead className="w-20 pr-5 text-center font-normal text-muted-foreground">
                    Action
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {slice.items.map((user) => (
                  <TableRow
                    key={user.id}
                    data-state={selected.has(user.id) ? "selected" : undefined}
                    className="h-16 border-stroke-muted/30"
                  >
                    <TableCell className="pl-5">
                      <Checkbox
                        aria-label={`Select ${user.name}`}
                        checked={selected.has(user.id)}
                        onCheckedChange={(checked) => toggle([user.id], checked)}
                        className="size-6 border-stroke-muted/30"
                      />
                    </TableCell>
                    <TableCell>
                      <UserNameButton user={user} onViewDetails={onViewDetails} />
                    </TableCell>
                    <TableCell className="text-muted-foreground">{user.email}</TableCell>
                    <TableCell>
                      <UserTypeBadge type={user.type} />
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      <time dateTime={user.joinedAt.toISOString()}>
                        {formatShortDate(user.joinedAt)}
                      </time>
                    </TableCell>
                    <TableCell>
                      <UserStatusBadge status={user.status} />
                    </TableCell>
                    <TableCell className="pr-5 text-center">
                      <UserActionsMenu user={user} onViewDetails={onViewDetails} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="border-t border-stroke-muted/30 px-4 pb-5 @2xl/page:px-5">
            <ListFooter slice={slice} noun="users" onPageChange={setPage} />
          </div>
        </>
      )}
    </DashboardCard>
  )
}
