"use client"

import { useField } from "formik"
import { Star } from "lucide-react"
import { useState, type ReactNode } from "react"

import { FieldError, FieldLegend, FieldSet } from "@/components/ui/field"
import { cn } from "@/lib/utils"

interface FormikStarRatingFieldProps {
  name: string
  legend: ReactNode
  /** One label per star, lowest first. */
  labels: readonly string[]
}

/** Native radios drawn as stars, so arrow keys and screen readers work. The value is 0 until chosen. */
export function FormikStarRatingField({ name, legend, labels }: FormikStarRatingFieldProps) {
  const [field, meta, helpers] = useField<number>(name)
  const [hovered, setHovered] = useState(0)
  const error = meta.touched ? meta.error : undefined
  const errorId = `field-${name}-error`
  const shown = hovered || field.value

  return (
    <FieldSet
      data-invalid={Boolean(error)}
      aria-describedby={error ? errorId : undefined}
      className="gap-2"
    >
      <FieldLegend className="mb-0 text-sm font-semibold text-primary data-[variant=legend]:text-sm">
        {legend}
      </FieldLegend>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <div className="-ml-1.5 flex" onMouseLeave={() => setHovered(0)}>
          {labels.map((label, index) => {
            const stars = index + 1
            return (
              <label
                key={label}
                onMouseEnter={() => setHovered(stars)}
                className="flex size-11 cursor-pointer items-center justify-center rounded-full has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
              >
                <input
                  type="radio"
                  name={name}
                  value={stars}
                  checked={field.value === stars}
                  onChange={() => helpers.setValue(stars)}
                  className="sr-only"
                />
                <span className="sr-only">
                  {stars} {stars === 1 ? "star" : "stars"}, {label}
                </span>
                <Star
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className={cn("size-8 text-stroke", stars <= shown && "fill-star text-star")}
                />
              </label>
            )
          })}
        </div>
        <span aria-hidden="true" className="text-sm text-muted-foreground">
          {labels[shown - 1]}
        </span>
      </div>
      <FieldError id={errorId} className="text-[13px]">
        {error}
      </FieldError>
    </FieldSet>
  )
}
