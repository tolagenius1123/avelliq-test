"use client"

import { useFormikContext } from "formik"
import { useEffect } from "react"

import { FieldRow } from "@/components/form/field-row"
import { FormikComboboxField } from "@/components/form/formik/formik-combobox-field"
import { FormikInputField } from "@/components/form/formik/formik-input-field"
import { FormikSelectField } from "@/components/form/formik/formik-select-field"
import { US_STATE_OPTIONS } from "@/features/auth/data/options"
import { useUsCities } from "@/features/auth/hooks/use-us-cities"

interface LocationValues {
  state: string
  city: string
}

function CityField() {
  const { values, setFieldValue } = useFormikContext<LocationValues>()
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

export function LocationFields() {
  return (
    <div className="flex flex-col gap-4">
      <FieldRow>
        <FormikSelectField
          name="state"
          label="State"
          placeholder="Select state"
          options={US_STATE_OPTIONS}
        />
        <CityField />
      </FieldRow>
      <FormikInputField
        name="zipCode"
        label="ZIP code"
        placeholder="Enter ZIP code"
        inputMode="numeric"
        autoComplete="postal-code"
        maxLength={10}
      />
    </div>
  )
}
