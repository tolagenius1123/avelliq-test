"use client"

import { useFormik } from "formik"
import { useState, type ReactElement } from "react"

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
import { Skeleton } from "@/components/ui/skeleton"
import { ScheduleCalendar } from "@/features/booking-flow/components/schedule-calendar"
import {
  fitStartTime,
  getFirstAvailableDate,
  getOpenStartTimes,
  isDayBlocked,
  toTimeValue,
} from "@/features/booking-flow/lib/schedule"
import { useProfessionalListing } from "@/features/find-care/hooks/use-professional-listing"
import { useUnavailableTimes } from "@/features/find-care/hooks/use-unavailable-times"
import {
  addHours,
  formatDateTime,
  formatHours,
  formatTimeRange,
  formatWeekdayMonthDay,
  parseLocalDateTime,
  startOfDay,
  toIsoDate,
  type TimeRange,
} from "@/lib/date"
import { rescheduleValidationSchema, type RescheduleFormValues } from "@/schemas/validation-schemas"

import { useRescheduleBooking } from "../hooks/use-reschedule-booking"
import { getLocalTimeZone } from "../lib/time-zone"
import type { Booking } from "../types"

interface RescheduleProps {
  booking: Booking
  now: Date
}

interface RescheduleFormProps extends RescheduleProps {
  availableDays: number[]
  blockedTimes: TimeRange[]
  onRejected: () => void
  onDone: () => void
}

function getInitialValues(
  { start, price: { hours } }: Booking,
  availableDays: number[],
  blockedTimes: TimeRange[],
  now: Date
) {
  const canKeepDay =
    availableDays.includes(start.getDay()) && !isDayBlocked(startOfDay(start), blockedTimes, hours)
  const date = toIsoDate(
    canKeepDay ? start : getFirstAvailableDate(now, availableDays, blockedTimes, hours)
  )
  return { date, startTime: fitStartTime(date, toTimeValue(start), blockedTimes, hours) }
}

function RescheduleForm({
  booking,
  now,
  availableDays,
  blockedTimes,
  onRejected,
  onDone,
}: RescheduleFormProps) {
  const { mutateAsync } = useRescheduleBooking()
  const { hours } = booking.price

  const formik = useFormik<RescheduleFormValues>({
    initialValues: getInitialValues(booking, availableDays, blockedTimes, now),
    validationSchema: rescheduleValidationSchema,
    onSubmit: async ({ date, startTime }) => {
      try {
        await mutateAsync({ id: booking.id, start: parseLocalDateTime(date, startTime) })
        onDone()
      } catch {
        // The mutation already explained the problem; the dialog stays open to pick another time.
        onRejected()
      }
    },
  })
  const { values, isSubmitting, setValues } = formik
  const start = parseLocalDateTime(values.date, values.startTime)
  const isUnchanged = start.getTime() === booking.start.getTime()

  return (
    <FormikForm formik={formik} aria-label="Reschedule booking" className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <ScheduleCalendar
          value={start}
          today={now}
          availableDays={availableDays}
          blockedTimes={blockedTimes}
          hours={hours}
          onChange={(date) =>
            setValues({
              date,
              startTime: fitStartTime(date, values.startTime, blockedTimes, hours),
            })
          }
        />
        <div className="flex flex-col gap-4">
          <FormikSelectField
            name="startTime"
            label="Start time"
            options={getOpenStartTimes(values.date, blockedTimes, hours)}
          />
          <p className="text-sm leading-[1.3] text-muted-foreground">
            {getLocalTimeZone(start).label}
          </p>
          <p className="rounded-[12px] bg-background p-4 text-sm leading-[1.4] text-muted-foreground">
            Your booking stays {formatHours(hours)} long and the price doesn&apos;t change.
          </p>
        </div>
      </div>
      <p
        aria-live="polite"
        className="rounded-[12px] bg-background p-4 text-base leading-[1.4] text-primary"
      >
        {isUnchanged ? "Current time" : "New time"}: {formatWeekdayMonthDay(start)} ·{" "}
        {formatTimeRange(start, addHours(start, hours))}
      </p>
      <DialogFooter>
        <DialogClose
          disabled={isSubmitting}
          render={<Button variant="outline-primary" size="pill-sm" className="h-11" />}
        >
          Keep current time
        </DialogClose>
        <SubmitButton
          size="pill-sm"
          className="h-11"
          isLoading={isSubmitting}
          loadingLabel="Rescheduling..."
          disabled={isUnchanged}
        >
          Reschedule
        </SubmitButton>
      </DialogFooter>
    </FormikForm>
  )
}

function RescheduleContent({ booking, now, onDone }: RescheduleProps & { onDone: () => void }) {
  const { data: professional, isError } = useProfessionalListing(booking.professional.id)
  const {
    data: blockedTimes = [],
    isPending: isBlockedPending,
    refetch: refreshBlockedTimes,
  } = useUnavailableTimes(booking.professional.id)

  if (now > booking.reschedulableUntil) {
    return (
      <p className="text-base leading-[1.4] text-ink-body">
        This booking could be rescheduled until {formatDateTime(booking.reschedulableUntil)}.
        Message {booking.professional.shortName} if something has come up.
      </p>
    )
  }
  if (isError) {
    return (
      <p className="text-base leading-[1.4] text-ink-body">
        We couldn&apos;t load {booking.professional.shortName}&apos;s available days. Please try
        again later.
      </p>
    )
  }
  if (!professional || isBlockedPending) return <Skeleton className="h-100 rounded-[12px]" />

  return (
    <RescheduleForm
      booking={booking}
      now={now}
      availableDays={professional.availableDays}
      blockedTimes={blockedTimes}
      onRejected={refreshBlockedTimes}
      onDone={onDone}
    />
  )
}

/** The trigger is a button element, so each page can style its own. */
export function RescheduleDialog({
  booking,
  now,
  trigger,
}: RescheduleProps & { trigger: ReactElement }) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger}>Reschedule</DialogTrigger>
      <DialogContent className="max-h-[calc(100svh-2rem)] gap-5 overflow-y-auto rounded-[24px] p-5 sm:max-w-161 sm:p-7.5">
        <DialogHeader className="border-b border-stroke/60 pr-8 pb-5">
          <DialogTitle className="font-heading text-xl font-medium text-ink-strong">
            Reschedule with {booking.professional.shortName}
          </DialogTitle>
          <DialogDescription>
            Currently {formatWeekdayMonthDay(booking.start)} ·{" "}
            {formatTimeRange(booking.start, booking.end)}
          </DialogDescription>
        </DialogHeader>
        <RescheduleContent booking={booking} now={now} onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  )
}
