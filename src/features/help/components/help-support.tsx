import Link from "next/link"
import type { ReactNode } from "react"

import { ButtonArrow } from "@/components/shared/button-arrow"
import { ComingSoonButton } from "@/components/shared/coming-soon-button"
import { buttonVariants } from "@/components/ui/button"
import { ROUTES } from "@/config/site"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { DashboardPageHeader } from "@/features/dashboard/components/dashboard-page-header"
import { FaqAccordion } from "@/features/faq/components/faq-accordion"
import { cn } from "@/lib/utils"

import { HELP_CONTENT, SUPPORT_CHANNELS } from "../data/content"
import type { HelpAudience, HelpResource, SupportChannel } from "../types"

function CardTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-(--card-spacing)">
      <h2 className="font-heading text-xl leading-[1.2] font-medium text-primary @xl/page:text-2xl">
        {children}
      </h2>
      {action}
    </div>
  )
}

function ChannelIcon({ icon: Icon }: Pick<SupportChannel, "icon">) {
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-background">
      <Icon aria-hidden="true" strokeWidth={1.5} className="size-5 text-primary" />
    </span>
  )
}

function SupportChannelItem({ channel }: { channel: SupportChannel }) {
  const { icon, title, description, detail, href } = channel
  const content = (
    <>
      <ChannelIcon icon={icon} />
      <span className="flex min-w-0 flex-col gap-1 text-sm leading-[1.4]">
        <span className="text-base font-medium text-ink-strong">{title}</span>
        <span className="text-ink-body">{description}</span>
        <span className="break-words text-muted-foreground">{detail}</span>
      </span>
    </>
  )
  const className = "flex items-start gap-4 rounded-[12px] bg-linen p-4 text-left"

  return href ? (
    <a href={href} className={cn(className, "transition-colors hover:bg-background")}>
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  )
}

function ResourceAction({ resource }: { resource: HelpResource }) {
  const className = "h-auto gap-1.25 p-0 font-normal text-primary"

  if (resource.href) {
    return (
      <Link href={resource.href} className={cn(buttonVariants({ variant: "link" }), className)}>
        {resource.actionLabel}
        <ButtonArrow />
      </Link>
    )
  }

  return (
    <ComingSoonButton variant="link" withArrow className={className}>
      {resource.actionLabel}
    </ComingSoonButton>
  )
}

export function HelpSupport({ audience }: { audience: HelpAudience }) {
  const { faqs, resources } = HELP_CONTENT[audience]

  return (
    <>
      <DashboardPageHeader
        title="Help & Support"
        description="Get the help you need, when you need it. We're here to support you."
      />

      <div className="grid grid-cols-1 items-start gap-5 @5xl/page:grid-cols-[minmax(0,1fr)_360px]">
        <DashboardCard className="gap-4">
          <CardTitle
            action={
              <Link
                href={ROUTES.faqs}
                className={cn(
                  buttonVariants({ variant: "link" }),
                  "h-auto gap-1.25 p-0 font-normal text-ink-strong"
                )}
              >
                View all FAQs
                <ButtonArrow />
              </Link>
            }
          >
            Frequently asked questions
          </CardTitle>
          <div className="px-(--card-spacing)">
            <FaqAccordion faqs={faqs} defaultOpenFirst={false} />
          </div>
        </DashboardCard>

        <DashboardCard className="gap-4">
          <div className="flex flex-col gap-1.5">
            <CardTitle>Contact support</CardTitle>
            <p className="px-(--card-spacing) text-sm text-muted-foreground">
              Choose how you&apos;d like to get help.
            </p>
          </div>
          <ul className="flex flex-col gap-3 px-(--card-spacing)">
            {SUPPORT_CHANNELS.map((channel) => (
              <li key={channel.title}>
                <SupportChannelItem channel={channel} />
              </li>
            ))}
          </ul>
        </DashboardCard>
      </div>

      <section aria-labelledby="help-resources" className="flex flex-col gap-4">
        <h2
          id="help-resources"
          className="font-heading text-xl leading-[1.2] font-medium text-primary @xl/page:text-2xl"
        >
          Helpful resources
        </h2>
        <ul className="grid grid-cols-1 gap-4 @2xl/page:grid-cols-3 @xl/page:gap-5">
          {resources.map((resource) => (
            <li key={resource.title}>
              <DashboardCard className="h-full gap-4">
                <div className="flex flex-1 flex-col items-start gap-4 px-(--card-spacing)">
                  <ChannelIcon icon={resource.icon} />
                  <div className="flex flex-1 flex-col gap-1.5">
                    <h3 className="text-base leading-[1.4] font-medium text-ink-strong">
                      {resource.title}
                    </h3>
                    <p className="text-sm leading-[1.4] text-muted-foreground">
                      {resource.description}
                    </p>
                  </div>
                  <ResourceAction resource={resource} />
                </div>
              </DashboardCard>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
