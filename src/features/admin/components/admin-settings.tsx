"use client"

import { useFormik } from "formik"
import { Bell, Calendar, ChevronRight, Info, Settings, Shield } from "lucide-react"

import { FormikForm } from "@/components/form/formik/formik-form"
import { Button } from "@/components/ui/button"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { notifyComingSoon } from "@/lib/coming-soon"
import {
  adminSettingsValidationSchema,
  type AdminSettingsFormValues,
} from "@/schemas/validation-schemas"

import { MOCK_SETTINGS } from "../data/mock-settings"
import {
  CANCELLATION_WINDOW_OPTIONS,
  CURRENCY_OPTIONS,
  MINIMUM_NOTICE_OPTIONS,
  TIME_ZONE_OPTIONS,
} from "../data/settings-options"
import {
  SettingRow,
  SettingsFieldGrid,
  SettingsInput,
  SettingsSection,
  SettingsSelect,
  SettingSwitch,
} from "./settings-form-parts"

function ScopeNotice() {
  return (
    <DashboardCard className="flex-row items-start gap-3 rounded-[10px] border-0 px-4.5 py-3 text-sm leading-[1.3] @2xl/page:items-center">
      <Info aria-hidden="true" strokeWidth={1.5} className="size-5 shrink-0 text-ink-strong" />
      <p className="text-muted-foreground">
        <span className="block text-primary @2xl/page:mr-3 @2xl/page:inline">
          Workspace-wide settings
        </span>
        Changes apply to Avelliq. Booking rules affect new bookings only.
      </p>
    </DashboardCard>
  )
}

export function AdminSettings() {
  const formik = useFormik<AdminSettingsFormValues>({
    initialValues: MOCK_SETTINGS,
    validationSchema: adminSettingsValidationSchema,
    // Edits stay on the page as unsaved, so admins are never told a rule changed when it has not.
    onSubmit: notifyComingSoon,
  })

  return (
    <>
      <DashboardPageHeader
        title="Settings"
        description="Manage workspace defaults, booking rules, notifications, and admin access."
      />

      <ScopeNotice />

      <FormikForm formik={formik} aria-label="Workspace settings" className="flex flex-col gap-5">
        <div className="grid gap-5 @5xl/page:grid-cols-2">
          <SettingsSection
            icon={Settings}
            title="Workspace"
            description="Business details and regional defaults."
          >
            <SettingsFieldGrid>
              <SettingsInput name="workspaceName" label="Workspace name" />
              <SettingsInput name="supportEmail" label="Support email" type="email" />
              <SettingsSelect name="timeZone" label="Time zone" options={TIME_ZONE_OPTIONS} />
              <SettingsSelect name="currency" label="Currency" options={CURRENCY_OPTIONS} />
            </SettingsFieldGrid>
          </SettingsSection>

          <SettingsSection
            icon={Calendar}
            title="Booking rules"
            description="Set defaults for new service requests."
          >
            <SettingsFieldGrid>
              <SettingsSelect
                name="minimumNoticeHours"
                label="Minimum booking notice"
                options={MINIMUM_NOTICE_OPTIONS}
              />
              <SettingsSelect
                name="cancellationWindowHours"
                label="Free cancellation window"
                options={CANCELLATION_WINDOW_OPTIONS}
              />
            </SettingsFieldGrid>
            <SettingSwitch
              name="requireConfirmation"
              title="Require professional confirmation"
              description="Confirm availability before accepting a request."
            />
          </SettingsSection>

          <SettingsSection
            icon={Bell}
            title="Notifications"
            description="Choose which alerts go to admins."
          >
            <SettingSwitch
              name="notifyBookingUpdates"
              title="Booking updates"
              description="New requests, changes, and cancellations."
            />
            <SettingSwitch
              name="notifyPaymentExceptions"
              title="Payment exceptions"
              description="Failed payments and refund activity."
            />
            <SettingSwitch
              name="sendWeeklySummary"
              title="Weekly summary"
              description="A digest of bookings and reviews."
            />
          </SettingsSection>

          <SettingsSection
            icon={Shield}
            title="Security & access"
            description="Control how team members access the admin panel."
          >
            <SettingSwitch
              name="requireTwoFactor"
              title="Require two-factor authentication"
              description="Applies to all admin accounts."
            />
            <SettingSwitch
              name="sendSignInAlerts"
              title="Sign-in alerts"
              description="Notify admins about sign-ins on new devices."
            />
            <SettingRow title="Team access" description="Manage invitations and admin roles.">
              <Button
                variant="link"
                onClick={notifyComingSoon}
                className="h-9 gap-1.25 px-0 text-sm font-normal"
              >
                Manage team
                <ChevronRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
              </Button>
            </SettingRow>
          </SettingsSection>
        </div>

        <DashboardCard className="gap-3.5 border-0 px-(--card-spacing) py-3.5 @2xl/page:flex-row @2xl/page:items-center">
          <p className="flex-1 text-sm leading-[1.3] text-muted-foreground">
            Review your changes before saving.
          </p>
          <div className="flex flex-col gap-3.5 @md/page:flex-row">
            <Button
              variant="outline-primary"
              size="pill-sm"
              disabled={!formik.dirty}
              onClick={() => formik.resetForm()}
              className="h-10 border px-6 font-normal @md/page:flex-1"
            >
              Discard changes
            </Button>
            <Button
              type="submit"
              size="pill-sm"
              disabled={!formik.dirty}
              className="h-10 px-6 font-normal @md/page:flex-1"
            >
              Save changes
            </Button>
          </div>
        </DashboardCard>
      </FormikForm>
    </>
  )
}
