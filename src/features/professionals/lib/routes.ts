import { ROUTES } from "@/config/site"

export const PROFILE_QUERY_PARAM = "professional"

export const profileHref = (id: string) => `${ROUTES.findCare}?${PROFILE_QUERY_PARAM}=${id}`

export const bookingHref = (id: string) => `${ROUTES.findCare}/${id}/book`
