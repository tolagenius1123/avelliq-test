import type { AdminContent, ContentStatus, ContentType } from "../types"
import { centralTime } from "./sample-clock"

type ContentRow = [
  title: string,
  path: string,
  type: ContentType,
  status: ContentStatus,
  updatedOn: string,
  publishOn: string | null,
]

/** Newest update first, which is the order the table shows. */
const ROWS: ContentRow[] = [
  [
    "Booking and cancellation policy",
    "/help/cancellations",
    "help-article",
    "published",
    "2026-11-19",
    "2026-11-19",
  ],
  [
    "Holiday booking hours",
    "/announcements/holiday-hours",
    "announcement",
    "scheduled",
    "2026-11-18",
    "2026-11-24",
  ],
  [
    "Choosing the right care service",
    "/help/choosing-care",
    "help-article",
    "draft",
    "2026-11-18",
    null,
  ],
  ["How Avelliq works", "/how-it-works", "website-page", "published", "2026-11-17", "2026-11-12"],
  ["Safety and trust", "/safety", "website-page", "published", "2026-11-16", "2026-11-10"],
  [
    "Preparing for your first visit",
    "/help/first-visit",
    "help-article",
    "draft",
    "2026-11-15",
    null,
  ],
  [
    "New service areas in Austin",
    "/announcements/austin-expansion",
    "announcement",
    "scheduled",
    "2026-11-14",
    "2026-12-01",
  ],
  [
    "Frequently asked questions",
    "/help/faqs",
    "help-article",
    "published",
    "2026-11-13",
    "2026-11-08",
  ],
  ["About Avelliq", "/about", "website-page", "published", "2026-11-12", "2026-11-07"],
  ["Care services", "/services", "website-page", "published", "2026-11-11", "2026-11-06"],
  [
    "Paying for a booking",
    "/help/payments",
    "help-article",
    "published",
    "2026-11-10",
    "2026-11-05",
  ],
  ["Winter care checklist", "/help/winter-care", "help-article", "draft", "2026-11-10", null],
  [
    "Year-end support hours",
    "/announcements/year-end-support",
    "announcement",
    "scheduled",
    "2026-11-09",
    "2026-12-18",
  ],
  ["Contact us", "/contact", "website-page", "published", "2026-11-08", "2026-11-03"],
  [
    "How background checks work",
    "/help/background-checks",
    "help-article",
    "published",
    "2026-11-07",
    "2026-11-02",
  ],
  ["Careers at Avelliq", "/careers", "website-page", "draft", "2026-11-06", null],
  [
    "Messaging your professional",
    "/help/messages",
    "help-article",
    "published",
    "2026-11-05",
    "2026-10-30",
  ],
  [
    "Pet care is now available",
    "/announcements/pet-care",
    "announcement",
    "published",
    "2026-11-04",
    "2026-11-04",
  ],
  [
    "Join as a professional",
    "/professionals/join",
    "website-page",
    "published",
    "2026-11-03",
    "2026-10-28",
  ],
  ["Updating your profile", "/help/update-profile", "help-article", "draft", "2026-11-02", null],
  ["Privacy policy", "/privacy", "website-page", "published", "2026-11-01", "2026-10-26"],
  ["Terms and conditions", "/terms", "website-page", "published", "2026-10-31", "2026-10-26"],
  ["Referral program", "/announcements/referrals", "announcement", "draft", "2026-10-30", null],
  ["Leaving a review", "/help/reviews", "help-article", "published", "2026-10-29", "2026-10-24"],
]

const onDay = (day: string) => centralTime(`${day} 12:00`)

export const MOCK_CONTENTS: AdminContent[] = ROWS.map(
  ([title, path, type, status, updatedOn, publishOn]) => ({
    id: path,
    title,
    path,
    type,
    status,
    updatedAt: onDay(updatedOn),
    publishAt: publishOn ? onDay(publishOn) : null,
  })
)

const countByStatus = (status: ContentStatus) =>
  MOCK_CONTENTS.filter((content) => content.status === status).length

export const CONTENT_METRICS = {
  total: MOCK_CONTENTS.length,
  published: countByStatus("published"),
  drafts: countByStatus("draft"),
  scheduled: countByStatus("scheduled"),
}
