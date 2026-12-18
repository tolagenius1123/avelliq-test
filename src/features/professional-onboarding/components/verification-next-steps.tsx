"use client"

import { Car, IdCard, ScanFace, type LucideIcon } from "lucide-react"
import { useEffect, useRef } from "react"

import { Button } from "@/components/ui/button"
import { QuestionnaireLayout } from "@/features/questionnaire/components/questionnaire-layout"

import { REGISTRATION_HEADER } from "../data/registration-content"

const CHECKS: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: ScanFace,
    title: "Facial verification",
    description: "A quick selfie check that confirms you are the person applying.",
  },
  {
    icon: Car,
    title: "Driver's license",
    description: "A photo of your license to verify your identity.",
  },
  {
    icon: IdCard,
    title: "Social Security number",
    description: "Used only for the background screening.",
  },
]

export function VerificationNextSteps({ onContinue }: { onContinue: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    window.scrollTo({ top: 0 })
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <QuestionnaireLayout header={REGISTRATION_HEADER}>
      <div className="flex flex-col gap-3">
        <p className="text-sm text-primary uppercase">Next: verification</p>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="font-heading text-3xl leading-[1.2] font-medium text-primary outline-none sm:text-4xl"
        >
          Thank you. Your registration is in.
        </h1>
        <p className="text-base leading-[1.5] text-muted-foreground sm:text-lg">
          To keep every household safe, each Avelliq professional completes identity verification
          and a background screening.
        </p>
      </div>

      <ul className="flex flex-col gap-3">
        {CHECKS.map(({ icon: Icon, title, description }) => (
          <li
            key={title}
            className="flex items-start gap-4 rounded-[8px] border border-stroke bg-linen p-4"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icon aria-hidden="true" strokeWidth={1.5} className="size-5" />
            </span>
            <span className="flex flex-col gap-1">
              <span className="font-medium text-ink-strong">{title}</span>
              <span className="text-sm leading-[1.4] text-ink-body">{description}</span>
            </span>
          </li>
        ))}
      </ul>

      <p className="rounded-[8px] bg-primary/8 px-4 py-3 text-sm leading-[1.5] text-ink-body">
        Secure verification is not available online yet. You will complete it from your dashboard
        once it opens, and the Avelliq team will then review and approve your application.
      </p>

      <Button size="pill-lg" onClick={onContinue}>
        Continue to my dashboard
      </Button>
    </QuestionnaireLayout>
  )
}
