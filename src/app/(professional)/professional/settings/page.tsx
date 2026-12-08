import type { Metadata } from "next"

import { DashboardPage } from "@/features/dashboard/components/dashboard-page"
import { Settings } from "@/features/settings/components/settings"
import { resolveSettingsSection, SETTINGS_SECTION_PARAM } from "@/features/settings/data/sections"

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage your Avelliq account preferences.",
  robots: { index: false, follow: false },
}

export default async function SettingsPage({ searchParams }: PageProps<"/professional/settings">) {
  const section = (await searchParams)[SETTINGS_SECTION_PARAM]

  return (
    <DashboardPage>
      <Settings audience="professional" active={resolveSettingsSection("professional", section)} />
    </DashboardPage>
  )
}
