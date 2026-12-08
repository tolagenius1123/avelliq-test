import { toIsoDate } from "@/lib/date"

/** Sample references for the professional dashboard's mock jobs. */
export const getDateReference = (date: Date) => `AV-${toIsoDate(date).slice(2).replaceAll("-", "")}`
