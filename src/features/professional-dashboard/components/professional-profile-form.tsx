"use client"

import { useFormik } from "formik"
import { BadgeCheck, DollarSign, MapPin } from "lucide-react"
import { type ReactNode, useEffect, useMemo } from "react"
import { toast } from "sonner"

import { FieldRow } from "@/components/form/field-row"
import { FormikCheckboxGroupField } from "@/components/form/formik/formik-checkbox-group-field"
import { FormikForm } from "@/components/form/formik/formik-form"
import { FormikInputField } from "@/components/form/formik/formik-input-field"
import { FormikSelectField } from "@/components/form/formik/formik-select-field"
import { FormikTextareaField } from "@/components/form/formik/formik-textarea-field"
import { SubmitButton } from "@/components/form/submit-button"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { CARE_CATEGORIES, getCareTypes } from "@/features/professionals/data/categories"
import type { CareCategorySlug } from "@/features/professionals/types"
import { getApiErrorMessage } from "@/lib/api/api-client"
import { cn } from "@/lib/utils"
import {
  professionalListingValidationSchema,
  type ProfessionalListingFormValues,
} from "@/schemas/validation-schemas"

import { useMyListing, useUpdateMyListing } from "../hooks/use-my-listing"
import type { ProfessionalListing, ProfessionalListingUpdate } from "../types"
import { ProfileCompletionProgress } from "./profile-completion-progress"

const SAVE_ERROR_MESSAGE = "We couldn't save your profile. Please try again."

const CATEGORY_OPTIONS = CARE_CATEGORIES.map(({ slug, label }) => ({
  value: slug,
  label,
}))

/** Monday first, valued by Date.getDay() so the API gets 0 for Sunday. */
const WEEKDAY_OPTIONS = [
  { value: "1", label: "Monday" },
  { value: "2", label: "Tuesday" },
  { value: "3", label: "Wednesday" },
  { value: "4", label: "Thursday" },
  { value: "5", label: "Friday" },
  { value: "6", label: "Saturday" },
  { value: "0", label: "Sunday" },
]

const toFormValues = (listing: ProfessionalListing): ProfessionalListingFormValues => ({
  serviceCategory: listing.serviceCategory ?? "",
  careType: listing.careType ?? "",
  roleTitle: listing.roleTitle,
  hourlyRate: listing.hourlyRate?.toString() ?? "",
  experienceYears: listing.experienceYears?.toString() ?? "",
  availableDays: listing.availableDays.map(String),
  serviceArea: listing.serviceArea,
  headline: listing.headline,
  tagline: listing.tagline,
  about: listing.about,
  likes: listing.likes,
  dislikes: listing.dislikes,
  pitch: listing.pitch,
})

const toNumberOrNull = (value: string) => (value.trim() ? Number(value) : null)

const toUpdate = (values: ProfessionalListingFormValues): ProfessionalListingUpdate => ({
  serviceCategory: values.serviceCategory as CareCategorySlug,
  careType: values.careType || null,
  roleTitle: values.roleTitle,
  hourlyRate: toNumberOrNull(values.hourlyRate),
  experienceYears: toNumberOrNull(values.experienceYears),
  availableDays: values.availableDays.map(Number),
  serviceArea: values.serviceArea,
  headline: values.headline,
  tagline: values.tagline,
  about: values.about,
  likes: values.likes,
  dislikes: values.dislikes,
  pitch: values.pitch,
})

function ListingStatus({ listing }: { listing: ProfessionalListing }) {
  const { completion, isVerified } = listing

  return (
    <DashboardCard
      className={cn(
        "gap-4 rounded-[16px] px-5 py-5",
        completion.isListed ? "bg-mint" : "bg-leaf-soft"
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-medium text-ink-strong">
            {completion.isListed ? "Your profile is live in Find Care" : "Not listed yet"}
          </h2>
          <p className="text-sm text-ink-body">
            {completion.isListed
              ? "Families can find and book you."
              : "Fill in the required fields below so families can find you."}
            {completion.nextStep && ` Next: ${completion.nextStep.toLowerCase()}.`}
          </p>
        </div>
        {isVerified && (
          <span className="flex items-center gap-1 text-sm text-primary">
            Verified
            <BadgeCheck aria-hidden="true" className="size-4 fill-success text-white" />
          </span>
        )}
      </div>
      <ProfileCompletionProgress percent={completion.percent} />
    </DashboardCard>
  )
}

function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <DashboardCard className="gap-5 rounded-[16px] px-5 py-6">
      <h2 className="font-heading text-xl leading-[1.2] font-medium text-primary">{title}</h2>
      {children}
    </DashboardCard>
  )
}

function ProfileForm({ listing }: { listing: ProfessionalListing }) {
  const { mutateAsync: save } = useUpdateMyListing()

  const formik = useFormik<ProfessionalListingFormValues>({
    initialValues: toFormValues(listing),
    validationSchema: professionalListingValidationSchema,
    onSubmit: async (values, helpers) => {
      try {
        const saved = await save(toUpdate(values))
        helpers.resetForm({ values: toFormValues(saved) })
        toast.success(
          saved.completion.isListed
            ? "Profile saved. You're listed in Find Care."
            : "Profile saved."
        )
      } catch (error) {
        toast.error(getApiErrorMessage(error, SAVE_ERROR_MESSAGE))
      }
    },
  })

  const { serviceCategory, careType } = formik.values
  const careTypeOptions = useMemo(
    () =>
      getCareTypes(serviceCategory as CareCategorySlug).map((type) => ({
        value: type,
        label: type,
      })),
    [serviceCategory]
  )
  const { setFieldValue } = formik

  // A care type belongs to one category, so switching categories clears it.
  useEffect(() => {
    if (careType && !careTypeOptions.some(({ value }) => value === careType)) {
      void setFieldValue("careType", "")
    }
  }, [careType, careTypeOptions, setFieldValue])

  return (
    <FormikForm formik={formik} aria-label="Your public profile" className="flex flex-col gap-5">
      <FormSection title="Your service">
        <FieldRow className="gap-5">
          <FormikSelectField
            name="serviceCategory"
            label="Service category"
            placeholder="Select a category"
            options={CATEGORY_OPTIONS}
          />
          <FormikSelectField
            name="careType"
            label="Type of care"
            placeholder="Select a type of care"
            options={careTypeOptions}
          />
        </FieldRow>
        <FieldRow className="gap-5">
          <FormikInputField
            name="roleTitle"
            label="Role title"
            placeholder="e.g. Nanny, Housekeeper, Dog Walker"
            maxLength={60}
          />
          <FormikInputField
            name="serviceArea"
            label="Service area"
            optional
            hint="Shown to families. Leave blank to use your city."
            placeholder="e.g. Brooklyn, NY"
            startIcon={MapPin}
            maxLength={100}
          />
        </FieldRow>
      </FormSection>

      <FormSection title="Rate & availability">
        <FieldRow className="gap-5">
          <FormikInputField
            name="hourlyRate"
            label="Hourly rate (USD)"
            placeholder="e.g. 30"
            inputMode="numeric"
            startIcon={DollarSign}
          />
          <FormikInputField
            name="experienceYears"
            label="Years of experience"
            placeholder="e.g. 5"
            inputMode="numeric"
          />
        </FieldRow>
        <FormikCheckboxGroupField
          name="availableDays"
          legend="Days you are usually available"
          options={WEEKDAY_OPTIONS}
        />
      </FormSection>

      <FormSection title="About you">
        <FormikInputField
          name="headline"
          label="Headline"
          placeholder="e.g. Warm, patient nanny with 5 years of experience"
          maxLength={120}
        />
        <FormikInputField
          name="tagline"
          label="Tagline"
          optional
          placeholder="e.g. CPR certified · Speaks English and Spanish"
          maxLength={160}
        />
        <FormikTextareaField
          name="about"
          label="About"
          placeholder="Your background, the families you have worked with, and how you work."
          maxLength={1500}
        />
        <FieldRow className="gap-5">
          <FormikTextareaField
            name="likes"
            label="Likes"
            optional
            placeholder="What you enjoy about your work"
            maxLength={500}
          />
          <FormikTextareaField
            name="dislikes"
            label="Dislikes"
            optional
            placeholder="What you would rather avoid"
            maxLength={500}
          />
        </FieldRow>
        <FormikTextareaField
          name="pitch"
          label="Why you should book me"
          optional
          placeholder="What makes you a great fit for a family"
          maxLength={1000}
        />
      </FormSection>

      <div className="flex justify-end">
        <SubmitButton
          size="pill-lg"
          isLoading={formik.isSubmitting}
          loadingLabel="Saving..."
          disabled={!formik.dirty}
          className="w-full px-7 font-semibold sm:w-auto"
        >
          Save profile
        </SubmitButton>
      </div>
    </FormikForm>
  )
}

export function ProfessionalProfileForm() {
  const { data: listing, isError, refetch } = useMyListing()

  if (isError) {
    return (
      <DashboardCard className="items-start gap-3 rounded-[16px] px-5 py-6">
        <p className="text-muted-foreground">We couldn&apos;t load your profile.</p>
        <Button variant="link" className="h-auto p-0 font-normal" onClick={() => refetch()}>
          Try again
        </Button>
      </DashboardCard>
    )
  }

  if (!listing) {
    return (
      <div className="flex flex-col gap-5">
        <Skeleton className="h-28 rounded-[16px] bg-white" />
        <Skeleton className="h-80 rounded-[16px] bg-white" />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <ListingStatus listing={listing} />
      <ProfileForm listing={listing} />
    </div>
  )
}
