"use client"

import { useFormik } from "formik"
import Link from "next/link"

import { FormikForm } from "@/components/form/formik/formik-form"
import { FormikTextareaField } from "@/components/form/formik/formik-textarea-field"
import { SubmitButton } from "@/components/form/submit-button"
import { Button, buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ROUTES } from "@/config/site"
import {
  CareRequestFacts,
  CareRequestSection,
  CareRequestSheet,
} from "@/features/care-request/components/care-request-sheet"
import type { ProfessionalCareRequest } from "@/features/care-request/types"
import { formatDateTime } from "@/lib/date"
import { cn } from "@/lib/utils"
import {
  careRequestApplicationSchema,
  type CareRequestApplicationValues,
} from "@/schemas/validation-schemas"

import {
  useApplyToCareRequest,
  useWithdrawApplication,
} from "../hooks/use-professional-care-requests"
import { CareRequestPill } from "./care-request-pill"
import { ClientInitial } from "./care-request-row"

const PILL_ACTION_CLASS = "h-12 w-full rounded-full text-base font-normal"

function ApplyForm({
  request,
  onApplied,
}: {
  request: ProfessionalCareRequest
  onApplied: () => void
}) {
  const { mutateAsync } = useApplyToCareRequest()
  const formik = useFormik<CareRequestApplicationValues>({
    initialValues: { message: request.application?.message ?? "" },
    validationSchema: careRequestApplicationSchema,
    onSubmit: async ({ message }) => {
      try {
        await mutateAsync({ id: request.id, message: message.trim() })
        onApplied()
      } catch {
        // The mutation already shows the error.
      }
    },
  })

  return (
    <FormikForm formik={formik} aria-label="Apply to this request" className="flex flex-col gap-4">
      <FormikTextareaField
        name="message"
        label={`Note to ${request.client.firstName}`}
        optional
        placeholder="Say why you're a good fit, and when you can start."
      />
      <SubmitButton
        isLoading={formik.isSubmitting}
        loadingLabel={request.application ? "Saving..." : "Applying..."}
        className={PILL_ACTION_CLASS}
      >
        {request.application ? "Update note" : "Apply to request"}
      </SubmitButton>
    </FormikForm>
  )
}

function BlockedAction({ message, href, label }: { message: string; href: string; label: string }) {
  return (
    <div className="flex flex-col gap-3 text-sm text-muted-foreground">
      <p>{message}</p>
      <Link href={href} className={cn(buttonVariants(), PILL_ACTION_CLASS)}>
        {label}
      </Link>
    </div>
  )
}

function RequestActions({
  request,
  canApply,
  applicationsLeft,
  onDone,
}: {
  request: ProfessionalCareRequest
  canApply: boolean
  applicationsLeft: number | null
  onDone: () => void
}) {
  const withdraw = useWithdrawApplication()
  const isOpen = request.status === "open"

  if (isOpen && !request.application) {
    if (!canApply) {
      return (
        <BlockedAction
          message="You can apply once your profile is complete and our team has approved it."
          href={ROUTES.professionalProfile}
          label="Check your profile"
        />
      )
    }
    if (applicationsLeft === 0) {
      return (
        <BlockedAction
          message="You've used your free applications this month. Upgrade to keep applying, or wait until next month."
          href={ROUTES.professionalMembership}
          label="See membership plans"
        />
      )
    }
  }

  return (
    <div className="flex flex-col gap-3">
      {isOpen && !request.application && applicationsLeft !== null && (
        <p className="text-sm text-muted-foreground">
          {applicationsLeft} free {applicationsLeft === 1 ? "application" : "applications"} left
          this month
        </p>
      )}
      {isOpen && <ApplyForm request={request} onApplied={onDone} />}
      {request.application && (
        <Button
          variant="outline-primary"
          className={PILL_ACTION_CLASS}
          disabled={withdraw.isPending}
          aria-busy={withdraw.isPending}
          onClick={() => withdraw.mutate(request.id, { onSuccess: onDone })}
        >
          {withdraw.isPending ? "Withdrawing..." : "Withdraw application"}
        </Button>
      )}
    </div>
  )
}

interface CareRequestDetailsSheetProps {
  request?: ProfessionalCareRequest
  canApply: boolean
  applicationsLeft: number | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CareRequestDetailsSheet({
  request,
  canApply,
  applicationsLeft,
  open,
  onOpenChange,
}: CareRequestDetailsSheetProps) {
  const close = () => onOpenChange(false)

  return (
    <CareRequestSheet
      open={open}
      onOpenChange={onOpenChange}
      description={request ? `Care request from ${request.client.firstName}` : "Care request"}
      footer={
        request &&
        (request.status === "open" || request.application) && (
          <RequestActions
            request={request}
            canApply={canApply}
            applicationsLeft={applicationsLeft}
            onDone={close}
          />
        )
      }
    >
      {request && (
        <>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-4">
              <ClientInitial name={request.client.firstName} className="size-16 text-2xl" />
              <div className="flex flex-col gap-1 text-muted-foreground">
                <p className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
                  {request.client.firstName}
                </p>
                <p>Posted {formatDateTime(request.postedAt)}</p>
              </div>
            </div>
            <CareRequestPill request={request} />
          </div>
          <Separator className="bg-stroke/60" />
          <CareRequestFacts request={request} />
          {request.application && (
            <>
              <Separator className="bg-stroke/60" />
              <CareRequestSection title="Your application">
                <p className="text-muted-foreground">
                  Sent {formatDateTime(request.application.appliedAt)}
                </p>
                {request.application.message && (
                  <p className="rounded-[8px] bg-background p-3 whitespace-pre-line text-ink-strong">
                    {request.application.message}
                  </p>
                )}
              </CareRequestSection>
            </>
          )}
        </>
      )}
    </CareRequestSheet>
  )
}
