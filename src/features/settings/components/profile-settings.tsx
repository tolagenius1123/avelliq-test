"use client"

import { useFormik } from "formik"
import { toast } from "sonner"

import { FieldRow } from "@/components/form/field-row"
import { FieldShell } from "@/components/form/field-shell"
import { FormikForm } from "@/components/form/formik/formik-form"
import { FormikInputField } from "@/components/form/formik/formik-input-field"
import { SubmitButton } from "@/components/form/submit-button"
import { TextInput } from "@/components/form/text-input"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useAuthenticatedUser } from "@/features/auth/hooks/use-auth-queries"
import {
  useClientProfile,
  useUpdateClientProfile,
} from "@/features/client-profile/hooks/use-client-profile"
import type { ClientProfile } from "@/features/client-profile/types"
import { getApiErrorMessage } from "@/lib/api/api-client"
import {
  clientProfileValidationSchema,
  type ClientProfileFormValues,
} from "@/schemas/validation-schemas"

import type { SettingsSectionCopy } from "../types"
import { SettingsPanel } from "./settings-parts"

const SAVE_ERROR_MESSAGE = "We couldn't save your details. Please try again."

const toFormValues = (profile: ClientProfile): ClientProfileFormValues => ({
  fullName: profile.fullName,
  phoneNumber: profile.phoneNumber ?? "",
  city: profile.city ?? "",
  homeAddress: profile.homeAddress ?? "",
})

function ProfileForm({ profile }: { profile: ClientProfile }) {
  const { email } = useAuthenticatedUser()
  const { mutateAsync: save } = useUpdateClientProfile()

  const formik = useFormik<ClientProfileFormValues>({
    initialValues: toFormValues(profile),
    validationSchema: clientProfileValidationSchema,
    onSubmit: async (values, helpers) => {
      try {
        helpers.resetForm({ values: toFormValues(await save(values)) })
        toast.success("Details saved.")
      } catch (error) {
        toast.error(getApiErrorMessage(error, SAVE_ERROR_MESSAGE))
      }
    },
  })

  return (
    <FormikForm formik={formik} aria-label="Personal details" className="flex flex-col gap-5">
      <FieldRow className="gap-5">
        <FormikInputField name="fullName" label="Full name" autoComplete="name" maxLength={100} />
        <FieldShell name="email" label="Email address">
          {({ id }) => <TextInput id={id} type="email" value={email} disabled />}
        </FieldShell>
      </FieldRow>
      <FieldRow className="gap-5">
        <FormikInputField
          name="phoneNumber"
          label="Phone number"
          optional
          type="tel"
          autoComplete="tel"
          placeholder="+1 (202) 555-0147"
          maxLength={20}
        />
        <FormikInputField
          name="city"
          label="City"
          optional
          autoComplete="address-level2"
          placeholder="Brooklyn, NY"
          maxLength={100}
        />
      </FieldRow>
      <FormikInputField
        name="homeAddress"
        label="Home address"
        optional
        hint="Fills in your address when you book. Shared only with professionals you book."
        autoComplete="street-address"
        placeholder="123 Example Street, Apt 4B"
        maxLength={200}
      />
      <SubmitButton
        size="pill-lg"
        isLoading={formik.isSubmitting}
        loadingLabel="Saving..."
        disabled={!formik.dirty}
        className="w-full px-7 font-semibold sm:w-auto sm:self-end"
      >
        Save changes
      </SubmitButton>
    </FormikForm>
  )
}

function ProfileContent() {
  const { data: profile, isError, refetch } = useClientProfile()

  if (profile) return <ProfileForm profile={profile} />
  if (!isError) return <Skeleton className="h-80 rounded-[12px]" />

  return (
    <div className="flex flex-col items-start gap-3">
      <p className="text-muted-foreground">We couldn&apos;t load your details.</p>
      <Button variant="link" className="h-auto p-0 font-normal" onClick={() => refetch()}>
        Try again
      </Button>
    </div>
  )
}

export function ProfileSettings({ section }: { section: SettingsSectionCopy }) {
  return (
    <SettingsPanel title={section.title} description={section.description}>
      <ProfileContent />
    </SettingsPanel>
  )
}
