"use client"

import { REGEXP_ONLY_DIGITS } from "input-otp"

import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { cn } from "@/lib/utils"

import { FormikField, type FormikFieldBaseProps } from "./formik-field"

interface FormikOtpFieldProps extends FormikFieldBaseProps {
  length: number
}

export function FormikOtpField({ name, length, ...shellProps }: FormikOtpFieldProps) {
  return (
    <FormikField<string> name={name} {...shellProps}>
      {({ field, helpers, id, invalid, describedBy }) => (
        <InputOTP
          id={id}
          name={field.name}
          value={field.value ?? ""}
          onChange={(value) => helpers.setValue(value)}
          onBlur={() => helpers.setTouched(true)}
          maxLength={length}
          pattern={REGEXP_ONLY_DIGITS}
          inputMode="numeric"
          autoComplete="one-time-code"
          aria-invalid={invalid}
          aria-describedby={describedBy}
          containerClassName="w-full"
        >
          <InputOTPGroup className="w-full gap-2 sm:gap-3">
            {Array.from({ length }, (_, index) => (
              <InputOTPSlot
                key={index}
                index={index}
                className={cn(
                  "h-12 min-w-0 flex-1 rounded-[6px] border border-stroke text-xl font-semibold text-ink-strong first:rounded-[6px] last:rounded-[6px] sm:h-14",
                  invalid && "border-destructive ring-3 ring-destructive/20"
                )}
              />
            ))}
          </InputOTPGroup>
        </InputOTP>
      )}
    </FormikField>
  )
}
