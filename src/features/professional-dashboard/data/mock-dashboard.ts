import type { Activity } from "../types"

const MINUTE_MS = 60_000

export function createMockActivity(now: Date): Activity[] {
  const minutesAgo = (minutes: number) => new Date(now.getTime() - minutes * MINUTE_MS)

  return [
    {
      id: "activity-request",
      kind: "request",
      title: "New booking request",
      at: minutesAgo(2),
    },
    {
      id: "activity-confirmed",
      kind: "confirmed",
      title: "Booking confirmed",
      at: minutesAgo(60),
    },
    {
      id: "activity-message",
      kind: "message",
      title: "New message",
      at: minutesAgo(120),
    },
  ]
}
