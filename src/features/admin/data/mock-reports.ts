import type { ReportPeriod } from "../types"

const utcDay = (value: string) => new Date(`${value}T00:00:00Z`)

/** Newest first. Each period is compared with the one after it, so the oldest is only a baseline. */
export const REPORT_PERIODS: ReportPeriod[] = [
  {
    id: "2026-10-21",
    start: utcDay("2026-10-21"),
    end: utcDay("2026-11-19"),
    bookingVolume: [260, 305, 338, 357, 160],
    outcomes: { completed: 1_244, upcoming: 78, "in-progress": 48, cancelled: 50 },
    services: [
      { service: "housekeeping", bookings: 510, grossValue: 59_850 },
      { service: "senior-care", bookings: 365, grossValue: 45_625 },
      { service: "childcare", bookings: 320, grossValue: 49_600 },
      { service: "house-sitters", bookings: 225, grossValue: 27_385 },
    ],
    averageRating: 4.8,
  },
  {
    id: "2026-09-21",
    start: utcDay("2026-09-21"),
    end: utcDay("2026-10-20"),
    bookingVolume: [232, 268, 305, 325, 140],
    outcomes: { completed: 1_088, upcoming: 74, "in-progress": 46, cancelled: 62 },
    services: [
      { service: "housekeeping", bookings: 452, grossValue: 54_240 },
      { service: "senior-care", bookings: 330, grossValue: 41_250 },
      { service: "childcare", bookings: 288, grossValue: 46_400 },
      { service: "house-sitters", bookings: 200, grossValue: 26_120 },
    ],
    averageRating: 4.6,
  },
  {
    id: "2026-08-22",
    start: utcDay("2026-08-22"),
    end: utcDay("2026-09-20"),
    bookingVolume: [210, 238, 262, 281, 131],
    outcomes: { completed: 948, upcoming: 70, "in-progress": 42, cancelled: 62 },
    services: [
      { service: "housekeeping", bookings: 398, grossValue: 47_360 },
      { service: "senior-care", bookings: 292, grossValue: 36_500 },
      { service: "childcare", bookings: 256, grossValue: 41_200 },
      { service: "house-sitters", bookings: 176, grossValue: 22_990 },
    ],
    averageRating: 4.5,
  },
]
