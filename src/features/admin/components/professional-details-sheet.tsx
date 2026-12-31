"use client"

import {
  BriefcaseBusiness,
  CircleCheck,
  FileText,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { notifyComingSoon } from "@/lib/coming-soon"
import { formatDateTime, formatShortDate } from "@/lib/date"

import { professionalServiceLabel } from "../lib/filter-professionals"
import { useAdminProfessional, useDecideApplication } from "../hooks/use-admin-queries"
import type {
  AdminProfessional,
  AdminProfessionalDetail,
  ApplicationDecision,
  CredentialKind,
  ProfessionalActivity,
  ProfessionalCredential,
} from "../types"
import {
  AdminDetailsSheet,
  SHEET_ACTION_CLASS,
  SheetDetail,
  SheetQueryContent,
  SheetSectionTitle,
} from "./admin-details-sheet"
import { availabilityLabel, CredentialStatusBadge, VerificationBadge } from "./professional-badges"

const CREDENTIAL_LABELS: Record<CredentialKind, string> = {
  email: "Email address",
  "background-check": "Background check",
  qualification: "Care qualification",
}

const ACTIVITY_ICONS: Record<ProfessionalActivity["kind"], LucideIcon> = {
  verified: CircleCheck,
  submitted: FileText,
  created: BriefcaseBusiness,
}

const COUNT_WORDS = ["no", "one", "two", "three"]

const countWord = (count: number) => COUNT_WORDS[count] ?? String(count)

function nextStep(professional: AdminProfessionalDetail) {
  if (professional.availability === "suspended") {
    return {
      title: "This account is suspended",
      description: "It can't sign in and is hidden from Find Care until you reactivate it.",
    }
  }

  const awaiting = professional.credentials.filter(({ status }) => status === "awaiting-review")
  const rejected = professional.credentials.filter(({ status }) => status === "rejected")

  if (professional.verification === "verified") return null
  if (rejected.length > 0) {
    return {
      title: `Follow up on ${countWord(rejected.length)} credential ${rejected.length === 1 ? "issue" : "issues"}`,
      description: "Ask the professional to resubmit before this profile can be verified.",
    }
  }
  return {
    title: `Review ${countWord(awaiting.length)} submitted ${awaiting.length === 1 ? "credential" : "credentials"}`,
    description: "This profile won't appear in search until verification is complete.",
  }
}

function CredentialRow({ credential }: { credential: ProfessionalCredential }) {
  const isVerified = credential.status === "verified"
  const Icon = isVerified ? CircleCheck : FileText

  return (
    <li className="flex items-center gap-3 px-4 py-2.75">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/7 text-ink-strong">
        <Icon aria-hidden="true" strokeWidth={1.5} className="size-4.5" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.75">
        <p className="text-base leading-[1.4] text-ink-strong">
          {CREDENTIAL_LABELS[credential.kind]}
        </p>
        <p className="text-sm leading-[1.3] text-muted-foreground">
          {isVerified ? "Verified" : "Submitted"}
          {credential.at && (
            <>
              {" "}
              <time dateTime={credential.at.toISOString()}>{formatShortDate(credential.at)}</time>
            </>
          )}
        </p>
      </div>
      <CredentialStatusBadge status={credential.status} />
    </li>
  )
}

function ProfessionalDetails({ professional }: { professional: AdminProfessionalDetail }) {
  const step = nextStep(professional)
  const verifiedCount = professional.credentials.filter(
    ({ status }) => status === "verified"
  ).length

  return (
    <div className="flex flex-col gap-7.5 px-5 py-7 sm:px-7">
      <section className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <p className="min-w-0 flex-1 font-heading text-2xl leading-[1.2] font-medium text-primary">
            {professional.name}
          </p>
          <VerificationBadge status={professional.verification} />
        </div>
        <p className="text-base leading-[1.4] text-muted-foreground">
          {professionalServiceLabel(professional.service)}
          <span aria-hidden="true" className="px-2">
            ·
          </span>
          {professional.serviceArea}
        </p>
      </section>

      {step && (
        <div className="flex items-center gap-3.5 rounded-[10px] bg-background p-4">
          <ShieldCheck
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-6 shrink-0 text-ink-strong"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-1.25">
            <p className="text-base leading-[1.4] text-ink-strong">{step.title}</p>
            <p className="text-sm leading-[1.3] text-muted-foreground">{step.description}</p>
          </div>
        </div>
      )}

      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <SheetSectionTitle>Credentials</SheetSectionTitle>
          <p className="text-sm leading-[1.3] text-muted-foreground">
            {verifiedCount} of {professional.credentials.length} verified
          </p>
        </div>
        <ul className="flex flex-col divide-y divide-stroke overflow-hidden rounded-[10px] border border-stroke">
          {professional.credentials.map((credential) => (
            <CredentialRow key={credential.kind} credential={credential} />
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3.5">
        <SheetSectionTitle>Profile information</SheetSectionTitle>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-10">
          <SheetDetail label="Email address">
            <span className="break-all">{professional.email}</span>
          </SheetDetail>
          <SheetDetail label="Service area">{professional.serviceArea}</SheetDetail>
          <SheetDetail label="Date joined">
            <time dateTime={professional.joinedAt.toISOString()}>
              {formatShortDate(professional.joinedAt)}
            </time>
          </SheetDetail>
          <SheetDetail label="Availability">
            {availabilityLabel(professional.availability)}
          </SheetDetail>
        </dl>
      </section>

      <section className="flex flex-col gap-3">
        <SheetSectionTitle>Application activity</SheetSectionTitle>
        <ol className="flex flex-col gap-3">
          {professional.activity.map(({ id, kind, label, at }) => {
            const Icon = ACTIVITY_ICONS[kind]
            return (
              <li key={id} className="flex items-center gap-3 text-sm leading-[1.3]">
                <span className="flex size-8.5 shrink-0 items-center justify-center rounded-[8px] bg-primary/7 text-ink-strong">
                  <Icon aria-hidden="true" strokeWidth={1.5} className="size-4.5" />
                </span>
                <p className="min-w-0 flex-1 text-ink-strong">{label}</p>
                <time dateTime={at.toISOString()} className="shrink-0 text-muted-foreground">
                  {formatDateTime(at)}
                </time>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}

function SheetActions({
  professional,
  onDecided,
  onToggleSuspension,
}: {
  professional: AdminProfessional
  onDecided: () => void
  onToggleSuspension: (professional: AdminProfessional) => void
}) {
  const { mutate, isPending } = useDecideApplication()
  const { verification, availability } = professional

  if (availability === "suspended") {
    return (
      <Button
        size="pill"
        onClick={() => onToggleSuspension(professional)}
        className={SHEET_ACTION_CLASS}
      >
        Reactivate professional
      </Button>
    )
  }

  if (verification === "verified") {
    return (
      <>
        <Button
          variant="outline-primary"
          size="pill"
          onClick={() => onToggleSuspension(professional)}
          className={SHEET_ACTION_CLASS}
        >
          Suspend professional
        </Button>
        <Button size="pill" onClick={notifyComingSoon} className={SHEET_ACTION_CLASS}>
          Edit profile
        </Button>
      </>
    )
  }

  const decide = (decision: ApplicationDecision) =>
    mutate({ professional, decision }, { onSuccess: onDecided })

  return (
    <>
      {verification === "pending-review" && (
        <Button
          variant="outline-primary"
          size="pill"
          disabled={isPending}
          onClick={() => decide("rejected")}
          className={SHEET_ACTION_CLASS}
        >
          Reject application
        </Button>
      )}
      <Button
        size="pill"
        disabled={isPending}
        onClick={() => decide("approved")}
        className={SHEET_ACTION_CLASS}
      >
        Approve application
      </Button>
    </>
  )
}

interface ProfessionalDetailsSheetProps {
  professional: AdminProfessional | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onToggleSuspension: (professional: AdminProfessional) => void
}

export function ProfessionalDetailsSheet({
  professional,
  open,
  onOpenChange,
  onToggleSuspension,
}: ProfessionalDetailsSheetProps) {
  const detail = useAdminProfessional(open ? professional?.id : undefined)

  return (
    <AdminDetailsSheet
      title="Professional details"
      description={`Credentials, profile and application activity for ${professional?.name ?? "this professional"}`}
      open={open && professional !== null}
      onOpenChange={onOpenChange}
      actions={
        professional && (
          <SheetActions
            professional={professional}
            onDecided={() => onOpenChange(false)}
            onToggleSuspension={onToggleSuspension}
          />
        )
      }
    >
      <SheetQueryContent
        data={detail.data}
        isError={detail.isError}
        onRetry={() => void detail.refetch()}
      >
        {(loaded) => <ProfessionalDetails professional={loaded} />}
      </SheetQueryContent>
    </AdminDetailsSheet>
  )
}
