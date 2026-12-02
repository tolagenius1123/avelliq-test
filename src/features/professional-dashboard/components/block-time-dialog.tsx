"use client"

import { useFormik } from "formik"
import { CalendarX2 } from "lucide-react"
import { useId, useState } from "react"
import { toast } from "sonner"

import { FormikDateField } from "@/components/form/formik/formik-date-field"
import { FormikField } from "@/components/form/formik/formik-field"
import { FormikForm } from "@/components/form/formik/formik-form"
import { FormikSelectField } from "@/components/form/formik/formik-select-field"
import { SubmitButton } from "@/components/form/submit-button"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { getEndTimeOptions, START_TIME_OPTIONS } from "@/features/booking-flow/lib/schedule"
import { useNow } from "@/hooks/use-now"
import { addDays, formatMonthDayYear, parseLocalDateTime } from "@/lib/date"
import {
  BLOCK_TIME_INITIAL_VALUES,
  blockTimeValidationSchema,
  type BlockTimeFormValues,
} from "@/schemas/validation-schemas"

import { addBlockedTime } from "../lib/blocked-time-store"

const BLOCK_TYPE_OPTIONS = [
  { value: "full-day", label: "Full Day", description: "Block the entire day" },
  {
    value: "specific-hours",
    label: "Specific Hours",
    description: "Block only certain hours",
  },
] as const

function toBlockedTime({ blockType, date, startTime, endTime }: BlockTimeFormValues) {
  if (blockType === "full-day") {
    const start = parseLocalDateTime(date)
    return { start, end: addDays(start, 1), isFullDay: true }
  }
  return {
    start: parseLocalDateTime(date, startTime),
    end: parseLocalDateTime(date, endTime),
    isFullDay: false,
  }
}

function BlockTypeField() {
  const groupId = useId()

  return (
    <FormikField<string> name="blockType" label="Block Type">
      {({ field, helpers, id }) => (
        <RadioGroup
          id={id}
          aria-label="Block type"
          value={field.value}
          onValueChange={(value) => helpers.setValue(String(value))}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5"
        >
          {BLOCK_TYPE_OPTIONS.map(({ value, label, description }) => (
            <label
              key={value}
              htmlFor={`${groupId}-${value}`}
              className="flex cursor-pointer items-center gap-4 rounded-[12px] border border-stroke p-4 has-data-checked:border-primary has-data-checked:bg-sage"
            >
              <RadioGroupItem
                id={`${groupId}-${value}`}
                value={value}
                className="size-5 border-ink-strong data-checked:border-primary data-checked:bg-primary data-checked:text-white"
              />
              <span className="flex flex-col gap-1">
                <span className="text-sm font-medium text-ink-strong">{label}</span>
                <span className="text-sm text-muted-foreground">{description}</span>
              </span>
            </label>
          ))}
        </RadioGroup>
      )}
    </FormikField>
  )
}

export function BlockTimeDialog() {
  const [open, setOpen] = useState(false)
  const today = useNow()

  const formik = useFormik<BlockTimeFormValues>({
    initialValues: BLOCK_TIME_INITIAL_VALUES,
    validationSchema: blockTimeValidationSchema,
    onSubmit: (values, helpers) => {
      addBlockedTime(toBlockedTime(values))
      toast.success(`${formatMonthDayYear(parseLocalDateTime(values.date))} is blocked.`)
      helpers.resetForm()
      setOpen(false)
    },
  })
  const { values, isSubmitting } = formik
  const isSpecificHours = values.blockType === "specific-hours"

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)
    if (!nextOpen) formik.resetForm()
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={<Button size="pill-lg" className="font-normal" />}>
        <CalendarX2 aria-hidden="true" strokeWidth={1.5} />
        Block Time
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100svh-2rem)] gap-5 overflow-y-auto rounded-[24px] p-5 sm:max-w-161 sm:p-7.5">
        <DialogHeader className="border-b border-stroke/60 pb-5">
          <DialogTitle className="font-heading text-xl font-medium text-ink-strong">
            Block Time
          </DialogTitle>
          <DialogDescription>
            Set a period when you&apos;re unavailable for bookings.
          </DialogDescription>
        </DialogHeader>
        <FormikForm formik={formik} aria-label="Block time" className="flex flex-col gap-5">
          <BlockTypeField />
          <FormikDateField
            name="date"
            label="Date"
            placeholder="Choose a date"
            minDate={today ?? undefined}
          />
          {isSpecificHours && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FormikSelectField
                name="startTime"
                label="Start Time"
                placeholder="Select start time"
                options={START_TIME_OPTIONS}
              />
              <FormikSelectField
                name="endTime"
                label="End Time"
                placeholder="Select end time"
                options={values.startTime ? getEndTimeOptions(values.startTime) : []}
                disabled={!values.startTime}
              />
            </div>
          )}
          <p className="rounded-[8px] border border-stroke bg-background px-4 py-3 text-sm text-ink-body">
            Clients won&apos;t be able to book during this time.
          </p>
          <DialogFooter className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
            <DialogClose
              render={<Button variant="secondary" size="pill" className="font-normal" />}
            >
              Cancel
            </DialogClose>
            <SubmitButton
              size="pill"
              isLoading={isSubmitting}
              loadingLabel="Saving..."
              className="font-normal"
            >
              Save Blocked Time
            </SubmitButton>
          </DialogFooter>
        </FormikForm>
      </DialogContent>
    </Dialog>
  )
}
