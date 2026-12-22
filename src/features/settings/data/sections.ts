import { Bell, CreditCard, ShieldCheck, UserRound } from "lucide-react"

import { ROUTES } from "@/config/site"

import type { SettingsAudience, SettingsSection, SettingsSectionId } from "../types"

export const SETTINGS_SECTION_PARAM = "section"

const SECTIONS: Record<SettingsSectionId, SettingsSection> = {
  profile: {
    id: "profile",
    title: "Personal details",
    description: "Keep your name and contact details up to date.",
    icon: UserRound,
  },
  account: {
    id: "account",
    title: "Account settings",
    description: "See your profile the way clients do.",
    icon: UserRound,
  },
  notifications: {
    id: "notifications",
    title: "Notification preferences",
    description: "Choose how you'd like to receive updates from Avelliq.",
    icon: Bell,
  },
  privacy: {
    id: "privacy",
    title: "Privacy & security",
    description: "Control your data and keep your account secure.",
    icon: ShieldCheck,
  },
  payments: {
    id: "payments",
    title: "Payment preferences",
    description: "Manage your payment methods and billing details.",
    icon: CreditCard,
  },
}

const AUDIENCE_SECTIONS: Record<SettingsAudience, SettingsSectionId[]> = {
  client: ["profile", "notifications", "privacy"],
  professional: ["account", "notifications", "privacy", "payments"],
}

export const SETTINGS_ROOT: Record<SettingsAudience, string> = {
  client: ROUTES.settings,
  professional: ROUTES.professionalSettings,
}

export const getSettingsSections = (audience: SettingsAudience) =>
  AUDIENCE_SECTIONS[audience].map((id) => SECTIONS[id])

/** Falls back to the audience's first section for a missing or unknown value. */
export function resolveSettingsSection(audience: SettingsAudience, value: unknown) {
  const sections = AUDIENCE_SECTIONS[audience]
  return sections.find((id) => id === value) ?? sections[0]
}

export const settingsSectionHref = (audience: SettingsAudience, id: SettingsSectionId) =>
  `${SETTINGS_ROOT[audience]}?${SETTINGS_SECTION_PARAM}=${id}`
