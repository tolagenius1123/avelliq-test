import type { ProfessionalCareRequestView } from "@/features/care-request/types"

export const CARE_REQUEST_TABS: {
  value: ProfessionalCareRequestView
  label: string
  emptyMessage: string
}[] = [
  {
    value: "open",
    label: "Open Requests",
    emptyMessage: "No open care requests in your service category right now.",
  },
  {
    value: "applied",
    label: "Applied",
    emptyMessage: "You haven't applied to any care requests yet.",
  },
]
