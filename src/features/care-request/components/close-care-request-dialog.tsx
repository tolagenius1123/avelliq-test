"use client"

import { useState } from "react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

import { useCloseCareRequest } from "../hooks/use-care-requests"

export function CloseCareRequestDialog({ id }: { id: string }) {
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useCloseCareRequest()

  return (
    <AlertDialog open={open} onOpenChange={(next) => !isPending && setOpen(next)}>
      <AlertDialogTrigger
        render={
          <Button
            variant="outline-primary"
            className="h-12 w-full rounded-full text-base font-normal"
          />
        }
      >
        Close request
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl text-primary">
            Close this care request?
          </AlertDialogTitle>
          <AlertDialogDescription>
            Professionals will stop seeing it and no one new can apply. You can still view the
            people who already applied.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            variant="outline-primary"
            size="pill-sm"
            className="h-11"
            disabled={isPending}
          >
            Keep it open
          </AlertDialogCancel>
          <AlertDialogAction
            size="pill-sm"
            className="h-11"
            disabled={isPending}
            aria-busy={isPending}
            onClick={() => mutate(id, { onSuccess: () => setOpen(false) })}
          >
            {isPending ? "Closing..." : "Close request"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
