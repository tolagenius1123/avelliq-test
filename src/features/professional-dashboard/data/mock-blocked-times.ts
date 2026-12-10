import { addDays, startOfDay } from "@/lib/date"

import type { BlockedTime } from "../types"

export function createMockBlockedTimes(now: Date): BlockedTime[] {
  const midnight = startOfDay(now)
  const fullDay = (dayOffset: number): BlockedTime => {
    const start = addDays(midnight, dayOffset)
    return {
      id: `blocked-${dayOffset}`,
      start,
      end: addDays(start, 1),
      isFullDay: true,
    }
  }

  return [fullDay(3), fullDay(8)]
}
