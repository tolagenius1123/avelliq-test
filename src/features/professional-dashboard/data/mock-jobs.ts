import { getDateReference } from "@/features/bookings/lib/reference"
import type { BookingStatus } from "@/features/bookings/types"
import { addDays, addHours, startOfDay, startOfHour } from "@/lib/date"

import type { BlockedTime, CareClient, Job } from "../types"
import { CLIENTS } from "./clients"

interface JobTemplate {
  client: CareClient
  service: string
  serviceDetail: string
  dayOffset: number
  /** Omitted for the job that started an hour ago, so one job is always in progress. */
  startHour?: number
  hours: number
  hourlyRate: number
  status?: BookingStatus
  notes: string
}

const HOME = { address: "123 Example Street, Apt 4B", city: "Brooklyn, NY" }

/** One job per day, so that references built from the date stay unique. */
const JOB_TEMPLATES: JobTemplate[] = [
  {
    client: CLIENTS.maryWilliams,
    service: "Housekeeping",
    serviceDetail: "Cleaning",
    dayOffset: 0,
    hours: 3,
    hourlyRate: 30,
    notes: "Focus on the kitchen and bathrooms.",
  },
  {
    client: CLIENTS.emilyChen,
    service: "Childcare",
    serviceDetail: "Babysitting",
    dayOffset: 2,
    startHour: 10,
    hours: 3,
    hourlyRate: 28,
    notes: "Jamie naps after lunch. Snacks are in the pantry.",
  },
  {
    client: CLIENTS.eneomaAdebayo,
    service: "Childcare",
    serviceDetail: "After-school care",
    dayOffset: 4,
    startHour: 15,
    hours: 4,
    hourlyRate: 37.5,
    notes: "Homework help first, then a light snack.",
  },
  {
    client: CLIENTS.graceOkafor,
    service: "Senior care",
    serviceDetail: "Care visit",
    dayOffset: 6,
    startHour: 9,
    hours: 4,
    hourlyRate: 47.5,
    status: "pending",
    notes: "A short walk before lunch, weather permitting.",
  },
  {
    client: CLIENTS.jamesCarter,
    service: "Housekeeping",
    serviceDetail: "Deep cleaning",
    dayOffset: 9,
    startHour: 9,
    hours: 5,
    hourlyRate: 32,
    notes: "Please bring eco friendly supplies.",
  },
  {
    client: CLIENTS.maryWilliams,
    service: "Housekeeping",
    serviceDetail: "Cleaning",
    dayOffset: 11,
    startHour: 13,
    hours: 3,
    hourlyRate: 30,
    status: "cancelled",
    notes: "Client is travelling this week.",
  },
  {
    client: CLIENTS.emilyChen,
    service: "Childcare",
    serviceDetail: "Babysitting",
    dayOffset: -2,
    startHour: 18,
    hours: 3,
    hourlyRate: 28,
    notes: "Bedtime at 8 PM.",
  },
  {
    client: CLIENTS.eneomaAdebayo,
    service: "Childcare",
    serviceDetail: "After-school care",
    dayOffset: -5,
    startHour: 15,
    hours: 4,
    hourlyRate: 37.5,
    notes: "Homework help first, then a light snack.",
  },
  {
    client: CLIENTS.graceOkafor,
    service: "Senior care",
    serviceDetail: "Care visit",
    dayOffset: -8,
    startHour: 9,
    hours: 4,
    hourlyRate: 47.5,
    status: "cancelled",
    notes: "Rescheduled by the family.",
  },
  {
    client: CLIENTS.jamesCarter,
    service: "Housekeeping",
    serviceDetail: "Cleaning",
    dayOffset: -12,
    startHour: 10,
    hours: 3,
    hourlyRate: 30,
    notes: "Spare key with the concierge.",
  },
  {
    client: CLIENTS.maryWilliams,
    service: "Housekeeping",
    serviceDetail: "Cleaning",
    dayOffset: -15,
    startHour: 14,
    hours: 3,
    hourlyRate: 30,
    notes: "Focus on the kitchen and bathrooms.",
  },
]

export function createMockJobs(now: Date): Job[] {
  const midnight = startOfDay(now)

  return JOB_TEMPLATES.map(({ dayOffset, startHour, hours, hourlyRate, status, ...details }) => {
    const start =
      startHour === undefined
        ? addHours(startOfHour(now), -1)
        : addHours(addDays(midnight, dayOffset), startHour)

    return {
      ...details,
      ...HOME,
      id: getDateReference(start),
      start,
      end: addHours(start, hours),
      hours,
      amount: hours * hourlyRate,
      status: status ?? "confirmed",
    }
  })
}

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
