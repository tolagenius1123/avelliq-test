import { ROUTES } from "@/config/site"

export const CARE_REQUEST_QUERY_PARAM = "request"

export const careRequestHref = (id: string) =>
  `${ROUTES.careRequests}?${CARE_REQUEST_QUERY_PARAM}=${id}`
