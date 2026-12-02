"use client"

import { useSyncExternalStore } from "react"

import type { BlockedTime } from "../types"

const NO_BLOCKED_TIMES: BlockedTime[] = []

let addedBlockedTimes = NO_BLOCKED_TIMES
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function addBlockedTime(details: Omit<BlockedTime, "id">): BlockedTime {
  const blockedTime = {
    ...details,
    id: `blocked-${details.start.getTime()}-${addedBlockedTimes.length}`,
  }
  addedBlockedTimes = [...addedBlockedTimes, blockedTime]
  listeners.forEach((notify) => notify())
  return blockedTime
}

export const useAddedBlockedTimes = () =>
  useSyncExternalStore(
    subscribe,
    () => addedBlockedTimes,
    () => NO_BLOCKED_TIMES
  )
