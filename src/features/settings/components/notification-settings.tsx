"use client"

import { Bell, Mail, MessageSquareText, Smartphone, type LucideIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import {
  useNotificationPreferences,
  useSetNotificationPreference,
} from "@/features/notifications/hooks/use-notification-preferences"
import type { NotificationChannel } from "@/features/notifications/types"

import type { SettingsSectionCopy } from "../types"
import { SettingsPanel, SettingsRow } from "./settings-parts"

const NOT_SENT_YET = "Not available yet. We'll use your choice once it is."

const CHANNELS: {
  id: NotificationChannel
  title: string
  description: string
  icon: LucideIcon
}[] = [
  { id: "email", title: "Email notifications", description: NOT_SENT_YET, icon: Mail },
  { id: "push", title: "Push notifications", description: NOT_SENT_YET, icon: Smartphone },
  { id: "sms", title: "SMS notifications", description: NOT_SENT_YET, icon: MessageSquareText },
  {
    id: "inApp",
    title: "In-app notifications",
    description: "Updates in the bell menu. Security alerts are always sent.",
    icon: Bell,
  },
]

export function NotificationSettings({ section }: { section: SettingsSectionCopy }) {
  const { data: preferences, isError, refetch } = useNotificationPreferences()
  const { mutate } = useSetNotificationPreference()

  return (
    <SettingsPanel title={section.title} description={section.description}>
      {preferences ? (
        <ul className="flex flex-col gap-4 @xl/page:gap-5">
          {CHANNELS.map(({ id, title, description, icon }) => (
            <li key={id}>
              <SettingsRow
                icon={icon}
                title={title}
                description={description}
                titleId={`notification-${id}`}
              >
                <Switch
                  aria-labelledby={`notification-${id}`}
                  checked={preferences[id]}
                  onCheckedChange={(isEnabled) => mutate({ channel: id, isEnabled })}
                  className="data-[size=default]:h-6 data-[size=default]:w-12 [&>[data-slot=switch-thumb]]:size-5! [&>[data-slot=switch-thumb]]:data-checked:translate-x-[calc(100%+2px)]!"
                />
              </SettingsRow>
            </li>
          ))}
        </ul>
      ) : isError ? (
        <div className="flex flex-col items-start gap-3">
          <p className="text-sm text-muted-foreground">
            We couldn&apos;t load your preferences. Check your connection and try again.
          </p>
          <Button variant="outline-primary" size="pill-sm" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : (
        <Skeleton className="h-80 rounded-[8px]" />
      )}
    </SettingsPanel>
  )
}
