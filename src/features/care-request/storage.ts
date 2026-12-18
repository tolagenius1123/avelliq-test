"use client"

import { useSyncExternalStore } from "react"

import {
  careRequestValidationSchema,
  type CareRequestFormValues,
} from "@/schemas/validation-schemas"

const CARE_REQUEST_STORAGE_KEY = "avelliq:care-request"

const listeners = new Set<() => void>()
let cachedRaw: string | null = null
let cachedValues: CareRequestFormValues | null = null

function readRaw() {
  try {
    return window.sessionStorage.getItem(CARE_REQUEST_STORAGE_KEY)
  } catch {
    return null
  }
}

/** The saved answers with unknown fields dropped, or null when there are none. */
function parse(raw: string | null): CareRequestFormValues | null {
  if (!raw) return null
  try {
    return careRequestValidationSchema.cast(JSON.parse(raw), {
      assert: false,
      stripUnknown: true,
    }) as CareRequestFormValues
  } catch {
    return null
  }
}

function getSnapshot() {
  const raw = readRaw()
  if (raw !== cachedRaw) {
    cachedRaw = raw
    cachedValues = parse(raw)
  }
  return cachedValues
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** A visitor's answers are kept until they sign up, then offered for posting. */
export function saveCareRequest(values: CareRequestFormValues) {
  try {
    window.sessionStorage.setItem(CARE_REQUEST_STORAGE_KEY, JSON.stringify(values))
  } catch (error) {
    console.warn("Could not save the care request for sign up.", error)
  }
}

export function clearSavedCareRequest() {
  try {
    window.sessionStorage.removeItem(CARE_REQUEST_STORAGE_KEY)
  } catch {
    // Storage may be unavailable; there is nothing to clear then.
  }
  listeners.forEach((notify) => notify())
}

export const useSavedCareRequest = () => useSyncExternalStore(subscribe, getSnapshot, () => null)
