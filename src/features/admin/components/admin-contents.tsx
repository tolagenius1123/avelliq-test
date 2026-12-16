"use client"

import { Calendar, CircleCheckBig, FileText, Pencil, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { StatGrid } from "@/features/dashboard/components/stat-grid"
import type { DashboardStat } from "@/features/dashboard/types"
import { notifyComingSoon } from "@/lib/coming-soon"
import { cn } from "@/lib/utils"

import { CONTENT_METRICS, MOCK_CONTENTS } from "../data/mock-contents"
import { useSampleDirectory } from "../hooks/use-sample-directory"
import {
  CONTENT_STATUS_LABELS,
  CONTENT_TYPE_LABELS,
  filterContents,
  filterOptions,
  INITIAL_CONTENT_FILTERS,
  statusOptions,
} from "../lib/filter-records"
import { formatCount } from "../lib/format"
import type { AdminContent } from "../types"
import { CentralTime } from "./central-time"
import { DirectoryFilter, RecordsDirectory, type RecordColumn } from "./records-directory"
import { RowActionsMenu } from "./row-actions-menu"
import { ContentBadge } from "./status-badges"

const TYPE_OPTIONS = filterOptions(CONTENT_TYPE_LABELS, "All content types")
const STATUS_OPTIONS = statusOptions(CONTENT_STATUS_LABELS)

/** "All content types" needs more room than half a phone screen. */
const STACKED_FILTER_CLASS = "col-span-2 @lg/page:col-span-1"

const STATS: DashboardStat[] = [
  { icon: FileText, label: "Total content", value: formatCount(CONTENT_METRICS.total) },
  { icon: CircleCheckBig, label: "Published", value: formatCount(CONTENT_METRICS.published) },
  { icon: Pencil, label: "Drafts", value: formatCount(CONTENT_METRICS.drafts) },
  { icon: Calendar, label: "Scheduled", value: formatCount(CONTENT_METRICS.scheduled) },
]

function ContentTitle({ content: { title, path } }: { content: AdminContent }) {
  return (
    <div className="flex min-w-0 flex-col gap-1 leading-[1.3]">
      <p className="text-ink-strong">{title}</p>
      <p className="break-all text-muted-foreground">{path}</p>
    </div>
  )
}

function PublishDate({ content: { status, publishAt } }: { content: AdminContent }) {
  if (!publishAt) return "Not set"
  return (
    <CentralTime
      date={publishAt}
      show="date"
      className={cn(status === "scheduled" && "text-primary")}
    />
  )
}

function ContentActions({ content: { title, status } }: { content: AdminContent }) {
  const isPublished = status === "published"

  return (
    <RowActionsMenu
      subject={title}
      actions={[
        { label: "Edit content", onSelect: notifyComingSoon },
        {
          label: isPublished ? "Unpublish" : "Publish now",
          onSelect: notifyComingSoon,
          destructive: isPublished,
        },
      ]}
    />
  )
}

const COLUMNS: RecordColumn<AdminContent>[] = [
  { header: "Title", cell: (content) => <ContentTitle content={content} /> },
  { header: "Type", cell: ({ type }) => CONTENT_TYPE_LABELS[type], className: "w-41" },
  { header: "Status", cell: ({ status }) => <ContentBadge status={status} />, className: "w-34.5" },
  {
    header: "Last updated",
    cell: ({ updatedAt }) => <CentralTime date={updatedAt} show="date" />,
    className: "w-39.5",
    cellClassName: "text-muted-foreground",
  },
  {
    header: "Publish date",
    cell: (content) => <PublishDate content={content} />,
    className: "w-39.5",
    cellClassName: "text-muted-foreground",
  },
  {
    header: "Action",
    cell: (content) => <ContentActions content={content} />,
    className: "w-24 text-center",
  },
]

export function AdminContents() {
  const directory = useSampleDirectory({
    items: MOCK_CONTENTS,
    initialFilters: INITIAL_CONTENT_FILTERS,
    filter: filterContents,
    pageSize: 9,
  })
  const { filters, update } = directory

  return (
    <>
      <DashboardPageHeader
        title="Contents"
        description="Manage website pages, help articles, and platform announcements."
        action={
          <Button
            size="pill-sm"
            onClick={notifyComingSoon}
            className="h-10 w-full px-6 @2xl/page:w-auto"
          >
            <Plus aria-hidden="true" />
            Create content
          </Button>
        }
      />

      <StatGrid aria-label="Content totals" stats={STATS} />

      <RecordsDirectory
        directory={directory}
        initialFilters={INITIAL_CONTENT_FILTERS}
        noun="items"
        searchLabel="Search content by title or URL"
        searchPlaceholder="Search by title or URL"
        filters={
          <>
            <DirectoryFilter
              label="Filter by content type"
              options={TYPE_OPTIONS}
              value={filters.type}
              onChange={(type) => update({ type })}
              className={cn(STACKED_FILTER_CLASS, "@2xl/page:w-50")}
            />
            <DirectoryFilter
              label="Filter by status"
              options={STATUS_OPTIONS}
              value={filters.status}
              onChange={(status) => update({ status })}
              className={STACKED_FILTER_CLASS}
            />
          </>
        }
        columns={COLUMNS}
        renderCard={(content) => (
          <div className="flex items-start justify-between gap-3 text-sm leading-[1.3]">
            <div className="flex min-w-0 flex-col items-start gap-2">
              <ContentTitle content={content} />
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                <ContentBadge status={content.status} />
                <span className="text-ink-strong">{CONTENT_TYPE_LABELS[content.type]}</span>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                <p>
                  Updated: <CentralTime date={content.updatedAt} show="date" />
                </p>
                <p>
                  Publish date: <PublishDate content={content} />
                </p>
              </div>
            </div>
            <ContentActions content={content} />
          </div>
        )}
      />
    </>
  )
}
