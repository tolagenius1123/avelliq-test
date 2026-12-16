import { siteConfig } from "@/config/site"
import type { AdminSettingsFormValues } from "@/schemas/validation-schemas"

export const MOCK_SETTINGS: AdminSettingsFormValues = {
  workspaceName: siteConfig.name,
  supportEmail: siteConfig.contact.email,
  timeZone: "America/Chicago",
  currency: "USD",
  minimumNoticeHours: "24",
  cancellationWindowHours: "24",
  requireConfirmation: true,
  notifyBookingUpdates: true,
  notifyPaymentExceptions: true,
  sendWeeklySummary: false,
  requireTwoFactor: true,
  sendSignInAlerts: true,
}
