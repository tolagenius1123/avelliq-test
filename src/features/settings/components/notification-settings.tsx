"use client"

import { Bell, Mail, MessageSquareText, Smartphone, type LucideIcon } from "lucide-react"

import { Switch } from "@/components/ui/switch"

import {
  setNotificationPreference,
  useNotificationPreferences,
} from "../lib/notification-preferences"
import type { NotificationChannel, SettingsSectionCopy } from "../types"
import { SettingsPanel, SettingsRow } from "./settings-parts"

const CHANNELS: { id: NotificationChannel; title: string; icon: LucideIcon }[] = [
  { id: "email", title: "Email notifications", icon: Mail },
  { id: "push", title: "Push notifications", icon: Smartphone },
  { id: "sms", title: "SMS notifications", icon: MessageSquareText },
  { id: "inApp", title: "In-app notifications", icon: Bell },
]

export function NotificationSettings({ section }: { section: SettingsSectionCopy }) {
  const preferences = useNotificationPreferences()

  return (
    <SettingsPanel title={section.title} description={section.description}>
      <ul className="flex flex-col gap-4 @xl/page:gap-5">
        {CHANNELS.map(({ id, title, icon }) => (
          <li key={id}>
            <SettingsRow icon={icon} title={title} titleId={`notification-${id}`}>
              <Switch
                aria-labelledby={`notification-${id}`}
                checked={preferences[id]}
                onCheckedChange={(isEnabled) => setNotificationPreference(id, isEnabled)}
                className="data-[size=default]:h-6 data-[size=default]:w-12 [&>[data-slot=switch-thumb]]:size-5! [&>[data-slot=switch-thumb]]:data-checked:translate-x-[calc(100%+2px)]!"
              />
            </SettingsRow>
          </li>
        ))}
      </ul>
    </SettingsPanel>
  )
}
