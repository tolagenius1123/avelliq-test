"use client"

import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"

import { saveFile } from "@/lib/save-file"

import { getReceiptPdf } from "../api"

export const useDownloadReceipt = () =>
  useMutation({
    mutationFn: getReceiptPdf,
    onSuccess: (pdf, reference) => saveFile(pdf, `avelliq-receipt-${reference}.pdf`),
    onError: () => toast.error("We couldn't download your receipt. Please try again."),
  })
