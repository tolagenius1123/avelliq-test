import type { CareRequest, CareRequestStatus } from "../types"

export type CareRequestTab = "all" | CareRequestStatus

export const CARE_REQUEST_TABS: {
  value: CareRequestTab
  label: string
  emptyMessage: string
}[] = [
  {
    value: "all",
    label: "All Requests",
    emptyMessage: "No care requests yet.",
  },
  {
    value: "pending",
    label: "Pending",
    emptyMessage: "No requests are waiting on you.",
  },
  {
    value: "accepted",
    label: "Accepted",
    emptyMessage: "You have not accepted any requests yet.",
  },
  {
    value: "declined",
    label: "Declined",
    emptyMessage: "You have not declined any requests.",
  },
  {
    value: "expired",
    label: "Expired",
    emptyMessage: "No requests have expired.",
  },
]

/** Requests nobody answered before the start time can no longer be accepted. */
export function resolveCareRequestStatus(
  { status, start }: CareRequest,
  now: Date
): CareRequestStatus {
  return status === "pending" && start <= now ? "expired" : status
}

export const matchesCareRequestTab = ({ status }: CareRequest, tab: CareRequestTab) =>
  tab === "all" || status === tab

export const getEstimatedTotal = ({
  hourlyRate,
  hours,
}: Pick<CareRequest, "hourlyRate" | "hours">) => hourlyRate * hours

export const formatDistance = (miles: number) => `${miles} miles away`
