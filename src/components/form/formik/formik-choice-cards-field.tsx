"use client"

import { useField } from "formik"
import type { ReactNode } from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

import type { SelectOption } from "../select-input"

const OPTIONS_CLASS = "grid grid-cols-1 gap-3 sm:grid-cols-2"
const CONTROL_CLASS = "border-[1.5px] border-primary/60 bg-white shadow-none"

interface FormikChoiceCardsFieldProps {
  name: string
  legend: ReactNode
  options: readonly SelectOption[]
  /** Lets several cards be picked; the field then holds a list instead of one value. */
  multiple: boolean
}

export function FormikChoiceCardsField({
  name,
  legend,
  options,
  multiple,
}: FormikChoiceCardsFieldProps) {
  const [field, meta, helpers] = useField<string | string[]>(name)
  const error = meta.touched && typeof meta.error === "string" ? meta.error : undefined
  const errorId = `field-${name}-error`
  const selected = Array.isArray(field.value) ? field.value : []

  const toggle = (value: string, checked: boolean) =>
    helpers.setValue(checked ? [...selected, value] : selected.filter((item) => item !== value))

  const cards = options.map(({ value, label }, index) => {
    const id = `field-${name}-${value}`
    const controlProps = {
      id,
      value,
      "aria-invalid": Boolean(error) && index === 0 ? true : undefined,
    }

    return (
      <FieldLabel
        key={value}
        htmlFor={id}
        className="cursor-pointer bg-linen text-base font-normal text-ink-strong transition-colors has-data-checked:border-primary has-data-checked:bg-primary/12 has-[>[data-slot=field]]:rounded-[8px] has-[>[data-slot=field]]:border-stroke has-[>[data-slot=field]]:has-data-checked:border-primary *:data-[slot=field]:min-h-14 *:data-[slot=field]:px-4"
      >
        <Field orientation="horizontal" className="h-full justify-between">
          <span className="leading-[1.4]">{label}</span>
          {multiple ? (
            <Checkbox
              {...controlProps}
              name={name}
              checked={selected.includes(value)}
              onCheckedChange={(checked) => toggle(value, checked)}
              className={CONTROL_CLASS}
            />
          ) : (
            <RadioGroupItem {...controlProps} className={CONTROL_CLASS} />
          )}
        </Field>
      </FieldLabel>
    )
  })

  return (
    <FieldSet
      data-invalid={Boolean(error)}
      aria-describedby={error ? errorId : undefined}
      className="min-w-0 gap-4"
    >
      <FieldLegend className="mb-4 font-normal text-muted-foreground data-[variant=legend]:text-sm">
        {legend}
      </FieldLegend>
      {multiple ? (
        <div className={OPTIONS_CLASS}>{cards}</div>
      ) : (
        <RadioGroup
          name={name}
          value={field.value}
          onValueChange={(value) => helpers.setValue(value as string)}
          className={OPTIONS_CLASS}
        >
          {cards}
        </RadioGroup>
      )}
      <FieldError id={errorId}>{error}</FieldError>
    </FieldSet>
  )
}
