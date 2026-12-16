"use client"

import type { ComponentProps } from "react"

import { TextInput } from "../text-input"
import { FormikField, type FormikFieldBaseProps } from "./formik-field"

type FormikInputFieldProps = FormikFieldBaseProps &
  Omit<ComponentProps<typeof TextInput>, "name" | "value" | "onChange" | "onBlur" | "id"> & {
    controlClassName?: string
  }

export function FormikInputField({
  name,
  label,
  optional,
  description,
  hint,
  className,
  controlClassName,
  ...inputProps
}: FormikInputFieldProps) {
  return (
    <FormikField<string>
      name={name}
      label={label}
      optional={optional}
      description={description}
      hint={hint}
      className={className}
    >
      {({ field, id, invalid, describedBy }) => (
        <TextInput
          {...inputProps}
          {...field}
          value={field.value ?? ""}
          id={id}
          className={controlClassName}
          aria-invalid={invalid}
          aria-describedby={describedBy}
        />
      )}
    </FormikField>
  )
}
