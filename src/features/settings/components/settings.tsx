import type { ComponentType } from "react"

import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"

import { getSettingsSections } from "../data/sections"
import type { SettingsAudience, SettingsSectionCopy, SettingsSectionId } from "../types"
import { AccountSettings } from "./account-settings"
import { NotificationSettings } from "./notification-settings"
import { PaymentSettings } from "./payment-settings"
import { PrivacySettings } from "./privacy-settings"
import { ProfileSettings } from "./profile-settings"
import { SettingsNav } from "./settings-nav"

const SECTION_CONTENT: Record<
  SettingsSectionId,
  ComponentType<{ section: SettingsSectionCopy }>
> = {
  profile: ProfileSettings,
  account: AccountSettings,
  notifications: NotificationSettings,
  privacy: PrivacySettings,
  payments: PaymentSettings,
}

interface SettingsProps {
  audience: SettingsAudience
  active: SettingsSectionId
}

export function Settings({ audience, active }: SettingsProps) {
  const section = getSettingsSections(audience).find(({ id }) => id === active)
  const Content = SECTION_CONTENT[active]

  return (
    <>
      <DashboardPageHeader
        title="Settings"
        description="Manage your account preferences and platform settings."
      />
      <div className="grid grid-cols-1 items-start gap-5 @4xl/page:grid-cols-[300px_minmax(0,1fr)] @6xl/page:grid-cols-[341px_minmax(0,1fr)]">
        <div className="@4xl/page:sticky @4xl/page:top-24">
          <SettingsNav audience={audience} active={active} />
        </div>
        {section && (
          <Content section={{ title: section.title, description: section.description }} />
        )}
      </div>
    </>
  )
}
