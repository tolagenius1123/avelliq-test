"use client"

import { Button } from "@/components/ui/button"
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

import type { AdminDirectory } from "../hooks/use-admin-queries"
import { useRowSelection } from "../hooks/use-row-selection"
import {
  hasActiveFilters,
  INITIAL_USER_FILTERS,
  JOINED_OPTIONS,
  STATUS_OPTIONS,
} from "../lib/filter-users"
import type { AdminUser, UserFilters } from "../types"
import { DirectoryResults, JoinedDate } from "./directory-results"
import { DIRECTORY_FILTER_SELECT_CLASS, DirectoryToolbar } from "./directory-search"
import { UserActionsMenu } from "./user-actions-menu"
import { UserStatusBadge, UserTypeBadge } from "./user-badges"

const COLUMNS = ["User", "Email", "User type", "Date joined", "Status"]

interface UsersDirectoryProps {
  directory: AdminDirectory<UserFilters, AdminUser>
  onViewDetails: (user: AdminUser) => void
  onToggleSuspension: (user: AdminUser) => void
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

export function UsersDirectory({
  directory,
  onViewDetails,
  onToggleSuspension,
}: UsersDirectoryProps) {
  const { filters, update, slice } = directory
  const selection = useRowSelection(slice?.items.map(({ id }) => id) ?? [])

  return (
    <DashboardCard className="gap-0 overflow-hidden rounded-[12px] border-0 py-0">
      <DirectoryToolbar
        searchLabel="Search users by name or email"
        query={filters.query}
        onQueryChange={(query) => update({ query })}
      >
        <OptionSelect
          aria-label="Filter by status"
          options={STATUS_OPTIONS}
          value={filters.status}
          onValueChange={(status) => update({ status })}
          className={DIRECTORY_FILTER_SELECT_CLASS}
        />
        <OptionSelect
          aria-label="Filter by date joined"
          options={JOINED_OPTIONS}
          value={filters.joined}
          onValueChange={(joined) => update({ joined })}
          className={DIRECTORY_FILTER_SELECT_CLASS}
        />
      </DirectoryToolbar>

      <DirectoryResults
        slice={slice}
        noun="users"
        isError={directory.isError}
        isFetching={directory.isFetching}
        onRetry={directory.refetch}
        hasFilters={hasActiveFilters(filters)}
        onClearFilters={() => update(INITIAL_USER_FILTERS)}
        onPageChange={directory.setPage}
      >
        {(users) => (
          <>
            <ul className="flex flex-col divide-y divide-stroke-muted/30 border-t border-stroke-muted/30 @4xl/page:hidden">
              {users.map((user) => (
                <li key={user.id} className="flex items-start gap-3 px-4 py-4">
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <UserNameButton user={user} onViewDetails={onViewDetails} />
                    <p className="truncate text-sm text-muted-foreground">{user.email}</p>
                    <div className="flex flex-wrap items-center gap-2">
                      <UserTypeBadge type={user.type} />
                      <UserStatusBadge status={user.status} />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Joined <JoinedDate date={user.joinedAt} />
                    </p>
                  </div>
                  <UserActionsMenu
                    user={user}
                    onViewDetails={onViewDetails}
                    onToggleSuspension={onToggleSuspension}
                  />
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
                        checked={selection.allOnPageSelected}
                        indeterminate={selection.someOnPageSelected}
                        onCheckedChange={selection.togglePage}
                        className="size-6 border-stroke-muted/30 bg-white"
                      />
                    </TableHead>
                    {COLUMNS.map((column) => (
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
                  {users.map((user) => (
                    <TableRow
                      key={user.id}
                      data-state={selection.isSelected(user.id) ? "selected" : undefined}
                      className="h-16 border-stroke-muted/30"
                    >
                      <TableCell className="pl-5">
                        <Checkbox
                          aria-label={`Select ${user.name}`}
                          checked={selection.isSelected(user.id)}
                          onCheckedChange={(checked) => selection.toggle([user.id], checked)}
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
                        <JoinedDate date={user.joinedAt} />
                      </TableCell>
                      <TableCell>
                        <UserStatusBadge status={user.status} />
                      </TableCell>
                      <TableCell className="pr-5 text-center">
                        <UserActionsMenu
                          user={user}
                          onViewDetails={onViewDetails}
                          onToggleSuspension={onToggleSuspension}
                        />
                      </TableCell>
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
