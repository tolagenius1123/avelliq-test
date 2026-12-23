import type { ReactNode, Ref } from "react"

interface DashboardPageHeaderProps {
  title: ReactNode
  description: string
  eyebrow?: ReactNode
  action?: ReactNode
  headingRef?: Ref<HTMLHeadingElement>
}

export function DashboardPageHeader({
  title,
  description,
  eyebrow,
  action,
  headingRef,
}: DashboardPageHeaderProps) {
  return (
    <section className="flex flex-col items-start justify-between gap-5 @2xl:flex-row @2xl:items-center">
      <div className="flex flex-col gap-3.5">
        {eyebrow}
        <div className="text-[26px] leading-[1.2] @2xl:text-[32px]">
          <h1
            ref={headingRef}
            tabIndex={headingRef ? -1 : undefined}
            className="font-heading font-semibold text-primary outline-none"
          >
            {title}
          </h1>
        </div>
        <p className="text-base leading-[1.4] text-muted-foreground">{description}</p>
      </div>
      {action}
    </section>
  )
}
