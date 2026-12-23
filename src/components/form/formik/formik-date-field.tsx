"use client"

import { Calendar as CalendarIcon, ChevronDown } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { formatMonthDayYear, parseLocalDateTime, toIsoDate } from "@/lib/date"
import { cn } from "@/lib/utils"

import { FIELD_CONTROL_CLASS } from "../field-control"
import { FormikField, type FormikFieldBaseProps } from "./formik-field"

interface FormikDateFieldProps extends FormikFieldBaseProps {
  placeholder: string
  minDate?: Date
  maxDate?: Date
}

/** Stores the chosen day as YYYY-MM-DD so it stays independent of the time zone. */
export function FormikDateField({
  name,
  placeholder,
  minDate,
  maxDate,
  ...shellProps
}: FormikDateFieldProps) {
  const [open, setOpen] = useState(false)

  return (
    <FormikField<string> name={name} {...shellProps}>
      {({ field, helpers, id, invalid, describedBy }) => {
        const selected = field.value ? parseLocalDateTime(field.value) : undefined

        return (
          <Popover
            open={open}
            onOpenChange={(nextOpen) => {
              setOpen(nextOpen)
              if (!nextOpen) helpers.setTouched(true, false)
            }}
          >
            <PopoverTrigger
              render={
                <Button
                  id={id}
                  variant="outline"
                  aria-invalid={invalid}
                  aria-describedby={describedBy}
                  className={cn(
                    FIELD_CONTROL_CLASS,
                    "h-10.5 w-full justify-start gap-3 font-normal"
                  )}
                />
              }
            >
              <CalendarIcon aria-hidden="true" strokeWidth={1.5} className="size-5 text-ink-body" />
              <span className={cn("flex-1 text-left", !selected && "text-ink-muted")}>
                {selected ? formatMonthDayYear(selected) : placeholder}
              </span>
              <ChevronDown aria-hidden="true" strokeWidth={1.5} className="size-4 text-ink-body" />
            </PopoverTrigger>
            <PopoverContent align="start" className="w-auto p-2">
              <Calendar
                mode="single"
                selected={selected}
                defaultMonth={selected ?? minDate}
                disabled={[
                  ...(minDate ? [{ before: minDate }] : []),
                  ...(maxDate ? [{ after: maxDate }] : []),
                ]}
                onSelect={(date) => {
                  helpers.setValue(date ? toIsoDate(date) : "")
                  setOpen(false)
                }}
                className="[--cell-size:--spacing(9)]"
              />
            </PopoverContent>
          </Popover>
        )
      }}
    </FormikField>
  )
}
