import type {
  AdminBooking,
  AdminBookingStatus,
  BookingEvent,
  BookingMetrics,
  ServiceCategory,
} from "../types"
import { centralTime, SAMPLE_NOW } from "./sample-clock"

type BookingRow = [
  number: number,
  service: ServiceCategory,
  client: string,
  professional: string,
  amount: number,
  status: AdminBookingStatus,
  bookedAt: string,
]

const ROWS: BookingRow[] = [
  [12580, "housekeeping", "David Miller", "Sofia Reyes", 150, "in-progress", "2026-11-19 10:31"],
  [12579, "senior-care", "Olivia Brown", "Emma Davis", 240, "pending", "2026-11-19 10:24"],
  [12578, "childcare", "Sarah Mitchell", "Jessica Williams", 120, "pending", "2026-11-19 10:09"],
  [12577, "house-sitters", "Michael Johnson", "Luis Ramirez", 95, "cancelled", "2026-11-19 09:54"],
  [12576, "childcare", "Daniel Anderson", "Maya Patel", 135, "in-progress", "2026-11-19 09:37"],
  [12575, "housekeeping", "Priya Shah", "Sofia Reyes", 160, "completed", "2026-11-19 08:45"],
  [12574, "senior-care", "David Miller", "Emma Davis", 220, "completed", "2026-11-18 17:18"],
  [12573, "house-sitters", "Jordan Lee", "Luis Ramirez", 110, "completed", "2026-11-18 16:32"],
  [12572, "childcare", "Olivia Brown", "Maya Patel", 125, "cancelled", "2026-11-18 15:46"],
  [12571, "housekeeping", "Avery Chen", "Sofia Reyes", 145, "completed", "2026-11-18 14:25"],
  [12570, "pet-care", "Grace Thompson", "Naomi Brooks", 80, "completed", "2026-11-17 13:12"],
  [12569, "concierge", "James Wilson", "Luis Ramirez", 175, "pending", "2026-11-16 11:40"],
  [12568, "senior-care", "Priya Shah", "Emma Davis", 260, "completed", "2026-11-14 09:05"],
  [12567, "childcare", "Jordan Lee", "Jessica Williams", 130, "completed", "2026-11-12 15:20"],
  [12566, "housekeeping", "Sarah Mitchell", "Naomi Brooks", 155, "completed", "2026-11-09 10:50"],
  [12565, "pet-care", "Avery Chen", "Maya Patel", 70, "cancelled", "2026-11-06 12:15"],
  [12564, "house-sitters", "Daniel Anderson", "Luis Ramirez", 190, "completed", "2026-11-02 16:05"],
  [12563, "concierge", "Michael Johnson", "Sofia Reyes", 165, "completed", "2026-10-28 14:30"],
  [12562, "housekeeping", "David Miller", "Sofia Reyes", 140, "completed", "2026-10-21 09:25"],
  [12561, "senior-care", "Grace Thompson", "Emma Davis", 230, "completed", "2026-10-08 11:10"],
  [12560, "childcare", "James Wilson", "Maya Patel", 115, "cancelled", "2026-09-24 08:55"],
]

export const MOCK_BOOKINGS: AdminBooking[] = ROWS.map(
  ([number, service, client, professional, amount, status, bookedAt]) => ({
    id: `BK-${number}`,
    service,
    client,
    professional,
    amount,
    status,
    bookedAt: centralTime(bookedAt),
  })
)

export const BOOKING_METRICS: BookingMetrics = {
  "in-progress": 48,
  pending: 126,
  completed: 11_964,
  cancelled: 442,
}

export const LATEST_BOOKING_EVENT: BookingEvent = {
  bookingId: "BK-12580",
  status: "in-progress",
  at: SAMPLE_NOW,
  syncedAt: SAMPLE_NOW,
}
