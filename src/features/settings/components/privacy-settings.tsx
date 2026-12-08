import { ArrowRight, DatabaseZap, KeyRound, ShieldCheck } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

import { ComingSoonButton } from "@/components/shared/coming-soon-button"
import { buttonVariants } from "@/components/ui/button"
import { ROUTES, siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

import type { SettingsSectionCopy } from "../types"
import { SettingsPanel, SettingsRow } from "./settings-parts"

const CTA_CLASS = "h-auto gap-1.25 p-0 text-sm leading-4 font-medium text-primary underline"

const DATA_REQUEST_HREF = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Data request")}`

function CtaContent({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-3" />
    </>
  )
}

export function PrivacySettings({ section }: { section: SettingsSectionCopy }) {
  return (
    <SettingsPanel title={section.title} description={section.description}>
      <ul className="flex flex-col gap-4 @xl/page:gap-5">
        <li>
          <SettingsRow
            icon={KeyRound}
            title="Change password"
            description="We'll email you a secure link to set a new password."
          >
            <Link
              href={ROUTES.forgotPassword}
              className={cn(buttonVariants({ variant: "link" }), CTA_CLASS)}
            >
              <CtaContent>Change password</CtaContent>
            </Link>
          </SettingsRow>
        </li>
        <li>
          <SettingsRow
            icon={ShieldCheck}
            title="Two-factor authentication"
            description="Add an extra layer of security to your account."
          >
            <ComingSoonButton variant="link" className={CTA_CLASS}>
              <CtaContent>Enable 2FA</CtaContent>
            </ComingSoonButton>
          </SettingsRow>
        </li>
        <li>
          <SettingsRow
            icon={DatabaseZap}
            title="Manage data"
            description="Ask our team to send you a copy of your data or delete it."
          >
            <a
              href={DATA_REQUEST_HREF}
              className={cn(buttonVariants({ variant: "link" }), CTA_CLASS)}
            >
              <CtaContent>Manage data</CtaContent>
            </a>
          </SettingsRow>
        </li>
      </ul>
    </SettingsPanel>
  )
}
