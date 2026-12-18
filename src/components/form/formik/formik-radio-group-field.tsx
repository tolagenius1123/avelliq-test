"use client"

import { useField } from "formik"
import type { ReactNode } from "react"

import {
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { cn } from "@/lib/utils"

import type { SelectOption } from "../select-input"

interface FormikRadioGroupFieldProps {
  name: string
  legend: ReactNode
  options: readonly SelectOption[]
  description?: ReactNode
  className?: string
}

export function FormikRadioGroupField({
  name,
  legend,
  options,
  description,
  className,
}: FormikRadioGroupFieldProps) {
  const [field, meta, helpers] = useField<string>(name)
  const error = meta.touched ? meta.error : undefined
  const errorId = `field-${name}-error`
  const descriptionId = description ? `field-${name}-description` : undefined

  return (
    <FieldSet
      data-invalid={Boolean(error)}
      aria-describedby={
        [descriptionId, error ? errorId : undefined].filter(Boolean).join(" ") || undefined
      }
      className={cn("gap-3", className)}
    >
      <FieldLegend className="mb-0 text-sm font-semibold text-primary data-[variant=legend]:text-sm">
        {legend}
      </FieldLegend>
      {description && <FieldDescription id={descriptionId}>{description}</FieldDescription>}
      <RadioGroup
        name={name}
        value={field.value}
        onValueChange={(value) => {
          helpers.setTouched(true, false)
          helpers.setValue(value as string)
        }}
        className="flex flex-wrap gap-x-6 gap-y-3"
      >
        {options.map(({ value, label }, index) => {
          const id = `field-${name}-${value}`
          return (
            <div key={value} className="flex min-h-6 items-center gap-2.5">
              <RadioGroupItem
                id={id}
                value={value}
                aria-invalid={Boolean(error) && index === 0 ? true : undefined}
                className="size-5 border-[1.5px] border-stroke bg-white [&_[data-slot=radio-group-indicator]]:size-5"
              />
              <FieldLabel htmlFor={id} className="text-sm font-normal text-ink">
                {label}
              </FieldLabel>
            </div>
          )
        })}
      </RadioGroup>
      <FieldError id={errorId} className="text-[13px]">
        {error}
      </FieldError>
    </FieldSet>
  )
}
