import type { ProfessionalFilters, ServiceCategory, VerificationFilter } from "../types"

export const SERVICE_LABELS: Record<ServiceCategory, string> = {
  childcare: "Child care",
  housekeeping: "Housekeeping",
  "house-sitters": "House sitting",
  "senior-care": "Senior care",
  concierge: "Concierge",
  "pet-care": "Pet care",
}

export const professionalServiceLabel = (service: ServiceCategory | null) =>
  service ? SERVICE_LABELS[service] : "No service yet"

export const SERVICE_OPTIONS: {
  value: ServiceCategory | "all"
  label: string
}[] = [
  { value: "all", label: "All services" },
  ...(Object.entries(SERVICE_LABELS) as [ServiceCategory, string][]).map(([value, label]) => ({
    value,
    label,
  })),
]

export const VERIFICATION_OPTIONS: {
  value: VerificationFilter
  label: string
}[] = [
  { value: "all", label: "Verification status" },
  { value: "needs-attention", label: "Needs attention" },
  { value: "pending-review", label: "Pending review" },
  { value: "action-required", label: "Action required" },
  { value: "verified", label: "Verified" },
]

export const INITIAL_PROFESSIONAL_FILTERS: ProfessionalFilters = {
  query: "",
  service: "all",
  verification: "all",
}

export const hasActiveProfessionalFilters = ({
  query,
  service,
  verification,
}: ProfessionalFilters) => query.trim() !== "" || service !== "all" || verification !== "all"
