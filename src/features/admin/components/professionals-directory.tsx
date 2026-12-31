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
  hasActiveProfessionalFilters,
  INITIAL_PROFESSIONAL_FILTERS,
  professionalServiceLabel,
  SERVICE_OPTIONS,
  VERIFICATION_OPTIONS,
} from "../lib/filter-professionals"
import type { AdminProfessional, ProfessionalFilters } from "../types"
import { DirectoryResults, JoinedDate } from "./directory-results"
import { DIRECTORY_FILTER_SELECT_CLASS, DirectoryToolbar } from "./directory-search"
import { ProfessionalActionsMenu } from "./professional-actions-menu"
import { AvailabilityText, VerificationBadge } from "./professional-badges"

const COLUMNS = ["Professional", "Service", "Verification", "Availability", "Date joined"]

interface ProfessionalsDirectoryProps {
  directory: AdminDirectory<ProfessionalFilters, AdminProfessional>
  onViewDetails: (professional: AdminProfessional) => void
  onToggleSuspension: (professional: AdminProfessional) => void
}

function ProfessionalIdentity({
  professional,
  onViewDetails,
}: { professional: AdminProfessional } & Pick<ProfessionalsDirectoryProps, "onViewDetails">) {
  return (
    <div className="flex min-w-0 flex-col items-start gap-0.5 text-sm leading-[1.3]">
      <Button
        variant="link"
        onClick={() => onViewDetails(professional)}
        className="h-auto max-w-full justify-start p-0 text-left text-sm font-normal text-ink-strong"
      >
        <span className="truncate">{professional.name}</span>
      </Button>
      <p className="max-w-full truncate text-muted-foreground">{professional.email}</p>
    </div>
  )
}

export function ProfessionalsDirectory({
  directory,
  onViewDetails,
  onToggleSuspension,
}: ProfessionalsDirectoryProps) {
  const { filters, update: onFiltersChange, slice } = directory
  const selection = useRowSelection(slice?.items.map(({ id }) => id) ?? [])

  return (
    <DashboardCard
      id="professional-directory"
      aria-labelledby="professional-directory-title"
      className="scroll-mt-6 gap-0 overflow-hidden rounded-[12px] border-0 py-0"
    >
      <h2
        id="professional-directory-title"
        className="px-4 pt-4 font-heading text-xl leading-[1.2] font-medium text-ink-strong @2xl/page:px-5 @2xl/page:pt-4"
      >
        Professional directory
      </h2>

      <DirectoryToolbar
        searchLabel="Search professionals by name or email"
        query={filters.query}
        onQueryChange={(query) => onFiltersChange({ query })}
      >
        <OptionSelect
          aria-label="Filter by service"
          options={SERVICE_OPTIONS}
          value={filters.service}
          onValueChange={(service) => onFiltersChange({ service })}
          className={DIRECTORY_FILTER_SELECT_CLASS}
        />
        <OptionSelect
          aria-label="Filter by verification status"
          options={VERIFICATION_OPTIONS}
          value={filters.verification}
          onValueChange={(verification) => onFiltersChange({ verification })}
          className={`${DIRECTORY_FILTER_SELECT_CLASS} @2xl/page:w-53.5`}
        />
      </DirectoryToolbar>

      <DirectoryResults
        slice={slice}
        noun="professionals"
        isError={directory.isError}
        isFetching={directory.isFetching}
        onRetry={directory.refetch}
        hasFilters={hasActiveProfessionalFilters(filters)}
        onClearFilters={() => onFiltersChange(INITIAL_PROFESSIONAL_FILTERS)}
        onPageChange={directory.setPage}
      >
        {(professionals) => (
          <>
            <ul className="flex flex-col divide-y divide-stroke-muted/30 border-t border-stroke-muted/30 @4xl/page:hidden">
              {professionals.map((professional) => (
                <li key={professional.id} className="flex items-start gap-3 px-4 py-4">
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <ProfessionalIdentity
                      professional={professional}
                      onViewDetails={onViewDetails}
                    />
                    <p className="text-sm text-ink-strong">
                      {professionalServiceLabel(professional.service)}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <VerificationBadge status={professional.verification} />
                      <AvailabilityText availability={professional.availability} />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Joined <JoinedDate date={professional.joinedAt} />
                    </p>
                  </div>
                  <ProfessionalActionsMenu
                    professional={professional}
                    onViewDetails={onViewDetails}
                    onToggleSuspension={onToggleSuspension}
                  />
                </li>
              ))}
            </ul>

            <div className="hidden @4xl/page:block">
              <Table className="table-fixed">
                <TableHeader className="bg-background [&_tr]:border-0">
                  <TableRow className="h-11 hover:bg-transparent">
                    <TableHead className="w-14 pl-5">
                      <Checkbox
                        aria-label="Select all professionals on this page"
                        checked={selection.allOnPageSelected}
                        indeterminate={selection.someOnPageSelected}
                        onCheckedChange={selection.togglePage}
                        className="size-6 border-stroke-muted/30 bg-white"
                      />
                    </TableHead>
                    {COLUMNS.map((column, index) => (
                      <TableHead
                        key={column}
                        className={
                          index === 0
                            ? "font-normal text-muted-foreground"
                            : "w-36 font-normal text-muted-foreground @6xl/page:w-40"
                        }
                      >
                        {column}
                      </TableHead>
                    ))}
                    <TableHead className="w-20 pr-5 text-center font-normal text-muted-foreground">
                      Action
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {professionals.map((professional) => (
                    <TableRow
                      key={professional.id}
                      data-state={selection.isSelected(professional.id) ? "selected" : undefined}
                      className="h-13.5 border-stroke-muted/30"
                    >
                      <TableCell className="pl-5">
                        <Checkbox
                          aria-label={`Select ${professional.name}`}
                          checked={selection.isSelected(professional.id)}
                          onCheckedChange={(checked) =>
                            selection.toggle([professional.id], checked)
                          }
                          className="size-6 border-stroke-muted/30"
                        />
                      </TableCell>
                      <TableCell>
                        <ProfessionalIdentity
                          professional={professional}
                          onViewDetails={onViewDetails}
                        />
                      </TableCell>
                      <TableCell className="text-ink-strong">
                        {professionalServiceLabel(professional.service)}
                      </TableCell>
                      <TableCell>
                        <VerificationBadge status={professional.verification} />
                      </TableCell>
                      <TableCell>
                        <AvailabilityText availability={professional.availability} />
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        <JoinedDate date={professional.joinedAt} />
                      </TableCell>
                      <TableCell className="pr-5 text-center">
                        <ProfessionalActionsMenu
                          professional={professional}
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
