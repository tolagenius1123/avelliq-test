import type { LucideIcon } from "lucide-react"

export type SettingsAudience = "client" | "professional"

export type SettingsSectionId = "profile" | "account" | "notifications" | "privacy" | "payments"

export interface SettingsSection {
  id: SettingsSectionId
  title: string
  description: string
  icon: LucideIcon
}

/** The serializable part of a section, which can cross into client components. */
export type SettingsSectionCopy = Pick<SettingsSection, "title" | "description">
