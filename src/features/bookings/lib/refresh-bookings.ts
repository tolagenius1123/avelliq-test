import type { QueryClient } from "@tanstack/react-query"

import { dashboardKeys } from "@/features/dashboard/hooks/use-dashboard-queries"
import { conversationKeys } from "@/features/messages/lib/conversation-cache"
import { notificationKeys } from "@/features/notifications/hooks/use-notifications"

import { bookingKeys } from "../hooks/use-bookings"

/** Creating or cancelling a booking also changes the overview, who can be messaged and notifications. */
export const refreshBookings = (queryClient: QueryClient) =>
  Promise.all(
    [bookingKeys.all, dashboardKeys.overview, conversationKeys.all, notificationKeys.list].map(
      (queryKey) => queryClient.invalidateQueries({ queryKey })
    )
  )
