"use client"

import { Download, LoaderCircle } from "lucide-react"
import type { ComponentProps } from "react"

import { Button } from "@/components/ui/button"

import { useDownloadReceipt } from "../hooks/use-download-receipt"

type DownloadReceiptButtonProps = Omit<
  ComponentProps<typeof Button>,
  "onClick" | "disabled" | "children"
> & {
  bookingId: string
}

export function DownloadReceiptButton({ bookingId, ...props }: DownloadReceiptButtonProps) {
  const { mutate, isPending } = useDownloadReceipt()
  const Icon = isPending ? LoaderCircle : Download

  return (
    <Button disabled={isPending} aria-busy={isPending} onClick={() => mutate(bookingId)} {...props}>
      <Icon
        aria-hidden="true"
        strokeWidth={1.5}
        className={isPending ? "motion-safe:animate-spin" : undefined}
      />
      {isPending ? "Downloading..." : "Download receipt"}
    </Button>
  )
}
