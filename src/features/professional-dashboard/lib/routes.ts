import { ROUTES } from "@/config/site"

export const JOB_QUERY_PARAM = "booking"

export const jobDetailsHref = (jobId: string) =>
  `${ROUTES.professionalCalendar}?${JOB_QUERY_PARAM}=${encodeURIComponent(jobId)}`
