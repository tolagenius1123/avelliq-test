import type { LucideIcon } from "lucide-react"

export type SettingsAudience = "client" | "professional"

export type SettingsSectionId = "account" | "notifications" | "privacy" | "payments"

export interface SettingsSection {
  id: SettingsSectionId
  title: string
  description: string
  icon: LucideIcon
}

/** The serializable part of a section, which can cross into client components. */
export type SettingsSectionCopy = Pick<SettingsSection, "title" | "description">

export type NotificationChannel = "email" | "push" | "sms" | "inApp"

export type NotificationPreferences = Record<NotificationChannel, boolean>
