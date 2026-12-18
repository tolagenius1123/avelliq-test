import type { SelectOption } from "@/components/form/select-input"

// The API accepts only these values (avelliq-server src/professional-onboarding/professional-onboarding-options.ts). Change both together.
export const PROFESSIONAL_SERVICE_OPTIONS: readonly SelectOption[] = [
  { value: "childcare", label: "Childcare" },
  { value: "senior-support", label: "Senior support" },
  { value: "housekeeping-organization", label: "Housekeeping and home organization" },
  { value: "household-management", label: "Household management" },
  { value: "personal-assistance-concierge", label: "Personal assistance and concierge" },
  { value: "education-tutoring", label: "Education and tutoring" },
  { value: "pet-care", label: "Pet care" },
  { value: "travel-support", label: "Travel support" },
  { value: "event-support", label: "Event support" },
]
