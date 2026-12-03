"use client"

import { ComboboxInput } from "../combobox-input"
import { FormikField, type FormikFieldBaseProps } from "./formik-field"

interface FormikComboboxFieldProps extends FormikFieldBaseProps {
  items: readonly string[]
  placeholder?: string
  emptyMessage?: string
  disabled?: boolean
}

export function FormikComboboxField({
  name,
  label,
  optional,
  description,
  hint,
  className,
  items,
  placeholder,
  emptyMessage,
  disabled,
}: FormikComboboxFieldProps) {
  return (
    <FormikField<string>
      name={name}
      label={label}
      optional={optional}
      description={description}
      hint={hint}
      className={className}
    >
      {({ field, helpers, id, invalid, describedBy }) => (
        <ComboboxInput
          id={id}
          name={field.name}
          items={items}
          value={field.value || null}
          onValueChange={(value) => helpers.setValue(value ?? "")}
          onBlur={() => helpers.setTouched(true, false)}
          placeholder={placeholder}
          emptyMessage={emptyMessage}
          disabled={disabled}
          aria-invalid={invalid}
          aria-describedby={describedBy}
        />
      )}
    </FormikField>
  )
}
