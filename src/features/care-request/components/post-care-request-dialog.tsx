"use client"

import type { ReactElement } from "react"

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import {
  createCareRequestInitialValues,
  type CareRequestFormValues,
} from "@/schemas/validation-schemas"

import { usePostCareRequest } from "../hooks/use-care-requests"
import { CareRequestForm } from "./care-request-form"

interface PostCareRequestDialogProps {
  trigger?: ReactElement
  triggerLabel?: string
  initialValues?: CareRequestFormValues
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onPosted?: () => void
}

export function PostCareRequestDialog({
  trigger,
  triggerLabel,
  initialValues = createCareRequestInitialValues(),
  open,
  onOpenChange,
  onPosted,
}: PostCareRequestDialogProps) {
  const postRequest = usePostCareRequest()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger render={trigger}>{triggerLabel}</DialogTrigger>}
      <DialogContent
        showCloseButton={false}
        className="max-w-[calc(100%-2rem)] gap-0 overflow-hidden rounded-[24px] bg-white p-0 text-ink ring-0 shadow-[0px_24px_48px_0px_rgba(15,77,66,0.16)] sm:max-w-180"
      >
        <CareRequestForm
          initialValues={initialValues}
          submitLabel="Post Care Request"
          loadingLabel="Posting..."
          onSubmit={async (values) => {
            try {
              await postRequest.mutateAsync(values)
            } catch {
              return
            }
            onOpenChange?.(false)
            onPosted?.()
          }}
        />
      </DialogContent>
    </Dialog>
  )
}
