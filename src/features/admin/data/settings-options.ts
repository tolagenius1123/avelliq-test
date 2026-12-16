import type { SelectOption } from "@/components/form/select-input"

export const TIME_ZONE_OPTIONS: SelectOption[] = [
  { value: "America/New_York", label: "Eastern Time (ET)" },
  { value: "America/Chicago", label: "Central Time (CT)" },
  { value: "America/Denver", label: "Mountain Time (MT)" },
  { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
  { value: "America/Anchorage", label: "Alaska Time (AKT)" },
  { value: "Pacific/Honolulu", label: "Hawaii Time (HT)" },
]

export const CURRENCY_OPTIONS: SelectOption[] = [
  { value: "USD", label: "USD (US Dollar)" },
  { value: "CAD", label: "CAD (Canadian Dollar)" },
  { value: "GBP", label: "GBP (British Pound)" },
  { value: "EUR", label: "EUR (Euro)" },
]

const HOUR_CHOICES = [12, 24, 48, 72]

export const MINIMUM_NOTICE_OPTIONS: SelectOption[] = HOUR_CHOICES.map((hours) => ({
  value: String(hours),
  label: `${hours} hours`,
}))

export const CANCELLATION_WINDOW_OPTIONS: SelectOption[] = HOUR_CHOICES.map((hours) => ({
  value: String(hours),
  label: `${hours} hours before start`,
}))
