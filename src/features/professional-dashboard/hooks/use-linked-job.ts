"use client"

import { useProfessionalSchedule } from "./use-professional-schedule"

/** The next job for this client, or the latest one when nothing is upcoming. */
export function useLinkedJob(clientId: string) {
  const { data } = useProfessionalSchedule()
  if (!data) return undefined

  const isForClient = ({ client }: { client: { id: string } }) => client.id === clientId
  return data.upcoming.find(isForClient) ?? data.jobs.findLast(isForClient)
}
