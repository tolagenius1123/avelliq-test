"use client"

import { ClipboardList } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"

import { clearSavedCareRequest, useSavedCareRequest } from "../storage"
import { PostCareRequestDialog } from "./post-care-request-dialog"

/** Offers to post the care request a visitor filled in before signing up. */
export function SavedCareRequestPrompt() {
  const saved = useSavedCareRequest()
  const [isFormOpen, setIsFormOpen] = useState(false)

  if (!saved) return null

  return (
    <section
      aria-label="Your saved care request"
      className="flex flex-col gap-4 rounded-[16px] border-[0.5px] border-stroke bg-white p-5 @2xl:flex-row @2xl:items-center"
    >
      <ClipboardList
        aria-hidden="true"
        strokeWidth={1.5}
        className="size-8 shrink-0 text-primary"
      />
      <div className="flex flex-1 flex-col gap-1">
        <h2 className="text-lg leading-[1.3] font-medium text-ink-strong">
          Finish posting your care request
        </h2>
        <p className="text-sm text-muted-foreground">
          You told us what you need before signing up. Check the details and post it so matching
          professionals can apply.
        </p>
      </div>
      <div className="flex flex-col gap-3 min-[400px]:flex-row">
        <Button
          variant="outline-primary"
          size="pill-sm"
          className="h-11 font-normal"
          onClick={clearSavedCareRequest}
        >
          Dismiss
        </Button>
        <Button size="pill-sm" className="h-11 font-normal" onClick={() => setIsFormOpen(true)}>
          Review and post
        </Button>
      </div>
      <PostCareRequestDialog
        initialValues={saved}
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onPosted={clearSavedCareRequest}
      />
    </section>
  )
}
