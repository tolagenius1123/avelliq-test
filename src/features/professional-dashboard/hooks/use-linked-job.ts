"use client"

import { useProfessionalSchedule } from "./use-professional-schedule"

/** The next job for this client, or the latest one when nothing is upcoming. */
export function useLinkedJob(clientId: string) {
  const schedule = useProfessionalSchedule()
  if (!schedule) return undefined

  const isForClient = ({ client }: { client: { id: string } }) => client.id === clientId
  return schedule.upcoming.find(isForClient) ?? schedule.jobs.findLast(isForClient)
}
