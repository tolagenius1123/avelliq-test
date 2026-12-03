import { ROUTES } from "@/config/site"

export const JOB_QUERY_PARAM = "booking"

export const jobDetailsHref = (jobId: string) =>
  `${ROUTES.professionalCalendar}?${JOB_QUERY_PARAM}=${encodeURIComponent(jobId)}`

export const clientConversationHref = (clientId: string) =>
  `${ROUTES.professionalMessages}/${encodeURIComponent(clientId)}`

export const RECEIPT_QUERY_PARAM = "receipt"

export const receiptHref = (paymentId: string) =>
  `${ROUTES.professionalMembershipPayments}?${RECEIPT_QUERY_PARAM}=${encodeURIComponent(paymentId)}`
