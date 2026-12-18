"use client"

import { useRouter } from "next/navigation"

import { authHref } from "@/features/auth/utils"
import { createCareRequestInitialValues } from "@/schemas/validation-schemas"

import { saveCareRequest } from "../storage"
import { CareRequestForm } from "./care-request-form"

/** Visitors' answers wait in the browser until they have signed up. */
export function GuestCareRequestForm({ serviceSlug }: { serviceSlug: string }) {
  const router = useRouter()

  return (
    <CareRequestForm
      initialValues={createCareRequestInitialValues(serviceSlug)}
      submitLabel="Continue to Sign Up"
      loadingLabel="Continuing..."
      onSubmit={(values) => {
        saveCareRequest(values)
        router.push(authHref("sign-up", "client"))
      }}
    />
  )
}
