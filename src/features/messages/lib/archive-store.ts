"use client"

import { useSyncExternalStore } from "react"

const NONE: ReadonlySet<string> = new Set()

let archivedIds = NONE
const listeners = new Set<() => void>()

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function toggleArchived(conversationId: string) {
  const next = new Set(archivedIds)
  if (!next.delete(conversationId)) next.add(conversationId)
  archivedIds = next
  listeners.forEach((notify) => notify())
}

/** The API does not store archiving yet, so it lasts until the page reloads. */
export const useArchivedIds = () =>
  useSyncExternalStore(
    subscribe,
    () => archivedIds,
    () => NONE
  )
