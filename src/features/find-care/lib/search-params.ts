import { ALL_AREAS, HOURLY_RATE, PAGE_SIZE } from "../data/options"
import type { CareSearch, ProfessionalSearchParams } from "../types"

const joinList = (values: string[]) => (values.length > 0 ? values.join(",") : undefined)

/** The slider's ends mean "no limit", so professionals outside its range still show. */
export function toSearchParams({
  category,
  criteria,
  filters,
  sort,
  page,
}: CareSearch): ProfessionalSearchParams {
  const [minRate, maxRate] = filters.hourlyRate
  const query = criteria.query.trim()

  return {
    category,
    q: query || undefined,
    area: criteria.area === ALL_AREAS ? undefined : criteria.area,
    day: criteria.date?.getDay(),
    careTypes: joinList(filters.careTypes),
    minRate: minRate > HOURLY_RATE.min ? minRate : undefined,
    maxRate: maxRate < HOURLY_RATE.max ? maxRate : undefined,
    experience: joinList(filters.experience),
    verified: filters.trust.includes("verified") || undefined,
    backgroundChecked: filters.trust.includes("background-checked") || undefined,
    sort,
    page,
    pageSize: PAGE_SIZE,
  }
}
