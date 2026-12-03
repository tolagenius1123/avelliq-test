"use client"

import { useSyncExternalStore } from "react"

import type { CareRequestStatus } from "../types"

type Response = Extract<CareRequestStatus, "accepted" | "declined">

const NO_RESPONSES: Partial<Record<string, Response>> = {}

let responses = NO_RESPONSES
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function respondToCareRequest(requestId: string, response: Response) {
  responses = { ...responses, [requestId]: response }
  listeners.forEach((notify) => notify())
}

/** Kept in memory until the care request API is connected. */
export const useCareRequestResponses = () =>
  useSyncExternalStore(
    subscribe,
    () => responses,
    () => NO_RESPONSES
  )
