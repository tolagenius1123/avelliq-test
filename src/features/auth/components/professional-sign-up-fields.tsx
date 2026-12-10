"use client"

import { useFormikContext } from "formik"
import { useEffect, type ComponentType, type Ref } from "react"

import { FieldRow } from "@/components/form/field-row"
import { FormikCheckboxField } from "@/components/form/formik/formik-checkbox-field"
import { FormikComboboxField } from "@/components/form/formik/formik-combobox-field"
import { FormikInputField } from "@/components/form/formik/formik-input-field"
import { FormikOtpField } from "@/components/form/formik/formik-otp-field"
import { FormikPasswordField } from "@/components/form/formik/formik-password-field"
import { FormikSelectField } from "@/components/form/formik/formik-select-field"
import { SERVICE_OPTIONS } from "@/features/services/data/service-options"
import { VERIFICATION_CODE_LENGTH } from "@/lib/patterns"
import type { ProfessionalSignUpFormValues } from "@/schemas/validation-schemas"

import { AVAILABILITY_OPTIONS, EXPERIENCE_OPTIONS, US_STATE_OPTIONS } from "../data/options"
import { useUsCities } from "../hooks/use-us-cities"
import type { ProfessionalSignUpStep } from "../types"
import { FormSection } from "./form-section"
import { TermsAgreementLabel } from "./terms-agreement-label"

interface StepFieldsProps {
  titleRef: Ref<HTMLLegendElement>
}

function AccountFields({ titleRef }: StepFieldsProps) {
  return (
    <FormSection title="Account Details" titleHidden titleRef={titleRef}>
      <FormikInputField
        name="emailAddress"
        label="Email Address"
        type="email"
        placeholder="jane.doe@example.com"
        autoComplete="email"
      />
      <FormikPasswordField name="password" label="Password" autoComplete="new-password" />
      <FormikCheckboxField
        name="agreeToTerms"
        label={<TermsAgreementLabel withBackgroundCheck />}
        className="mt-2"
      />
      <p className="rounded-[8px] bg-background px-4 py-3 text-sm leading-[1.3] text-muted-foreground">
        Choose a strong, unique password. Review your details and the agreement before creating your
        account.
      </p>
    </FormSection>
  )
}

function VerifyEmailFields({ titleRef }: StepFieldsProps) {
  const { values } = useFormikContext<ProfessionalSignUpFormValues>()

  return (
    <FormSection title="Verify Your Email" titleRef={titleRef}>
      <p className="-mt-2 text-sm leading-[1.4] text-muted-foreground">
        We sent a {VERIFICATION_CODE_LENGTH} digit code to{" "}
        <span className="font-semibold wrap-break-word text-ink-strong">{values.emailAddress}</span>
        . It expires in 10 minutes.
      </p>
      <FormikOtpField
        name="verificationCode"
        label="Verification Code"
        length={VERIFICATION_CODE_LENGTH}
      />
    </FormSection>
  )
}

function CityField() {
  const { values, setFieldValue } = useFormikContext<ProfessionalSignUpFormValues>()
  const { cities, isLoading } = useUsCities(values.state)
  const hasState = Boolean(values.state)

  // A city picked for one state is meaningless once the state changes.
  useEffect(() => {
    if (isLoading || !values.city || cities.includes(values.city)) return
    setFieldValue("city", "", false)
  }, [cities, isLoading, values.city, setFieldValue])

  return (
    <FormikComboboxField
      name="city"
      label="City"
      items={cities}
      disabled={!hasState || isLoading}
      placeholder={
        hasState ? (isLoading ? "Loading cities..." : "Search cities") : "Select state first"
      }
      emptyMessage="No cities match your search."
    />
  )
}

function PersonalFields({ titleRef }: StepFieldsProps) {
  return (
    <FormSection title="Personal Information" titleRef={titleRef}>
      <FieldRow>
        <FormikInputField
          name="firstName"
          label="First Name"
          placeholder="e.g. Jane"
          autoComplete="given-name"
        />
        <FormikInputField
          name="lastName"
          label="Last Name"
          placeholder="e.g. Doe"
          autoComplete="family-name"
        />
      </FieldRow>
      <FieldRow>
        <FormikInputField
          name="phoneNumber"
          label="Phone Number"
          type="tel"
          placeholder="(555) 123-4567"
          autoComplete="tel"
        />
        <FormikInputField
          name="dateOfBirth"
          label="Date of Birth"
          type="date"
          autoComplete="bday"
        />
      </FieldRow>
      <FieldRow>
        <FormikSelectField
          name="state"
          label="State"
          placeholder="Select state"
          options={US_STATE_OPTIONS}
        />
        <CityField />
      </FieldRow>
      <FieldRow>
        <FormikInputField
          name="homeAddress"
          label="Home Address"
          placeholder="123 Wellness Ave, Apt 4"
          autoComplete="street-address"
        />
        <FormikInputField
          name="zipCode"
          label="Zip Code"
          placeholder="94102"
          inputMode="numeric"
          autoComplete="postal-code"
        />
      </FieldRow>
    </FormSection>
  )
}

function ProfessionalFields({ titleRef }: StepFieldsProps) {
  return (
    <FormSection title="Professional Details" titleRef={titleRef}>
      <FormikSelectField
        name="serviceCategory"
        label="Service Category"
        placeholder="Select a service"
        options={SERVICE_OPTIONS}
      />
      <FieldRow>
        <FormikSelectField
          name="yearsOfExperience"
          label="Years of Experience"
          placeholder="Select experience"
          options={EXPERIENCE_OPTIONS}
        />
        <FormikSelectField
          name="availability"
          label="Availability"
          placeholder="Select availability"
          options={AVAILABILITY_OPTIONS}
        />
      </FieldRow>
      <FormikInputField
        name="certifications"
        label="Certifications & Licenses"
        optional
        placeholder="e.g. CNA, CPR Certified, First Aid"
      />
    </FormSection>
  )
}

export const PROFESSIONAL_SIGN_UP_FIELDS: Record<
  ProfessionalSignUpStep,
  ComponentType<StepFieldsProps>
> = {
  account: AccountFields,
  verify: VerifyEmailFields,
  personal: PersonalFields,
  professional: ProfessionalFields,
}
