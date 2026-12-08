"use client"

import { useSyncExternalStore } from "react"

import type { NotificationChannel, NotificationPreferences } from "../types"

const STORAGE_KEY = "avelliq:notification-preferences"

const DEFAULT_PREFERENCES: NotificationPreferences = {
  email: true,
  push: true,
  sms: false,
  inApp: true,
}

const listeners = new Set<() => void>()
let cached: NotificationPreferences | null = null

function read(): NotificationPreferences {
  if (cached) return cached

  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as unknown
    cached = {
      ...DEFAULT_PREFERENCES,
      ...(typeof stored === "object" ? stored : {}),
    }
  } catch {
    cached = DEFAULT_PREFERENCES
  }
  return cached
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function setNotificationPreference(channel: NotificationChannel, isEnabled: boolean) {
  cached = { ...read(), [channel]: isEnabled }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cached))
  listeners.forEach((notify) => notify())
}

/** Saved on this device only until the API stores notification preferences. */
export const useNotificationPreferences = () =>
  useSyncExternalStore(subscribe, read, () => DEFAULT_PREFERENCES)
