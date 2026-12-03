"use client"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput as ComboboxTextInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { cn } from "@/lib/utils"

import { FIELD_CONTROL_CLASS } from "./field-control"

// Rendering thousands of options at once makes typing sluggish; the filter narrows the list as the user types.
const VISIBLE_ITEM_LIMIT = 50

export interface ComboboxInputProps {
  items: readonly string[]
  value: string | null
  onValueChange: (value: string | null) => void
  onBlur?: () => void
  placeholder?: string
  emptyMessage?: string
  id?: string
  name?: string
  disabled?: boolean
  className?: string
  "aria-invalid"?: boolean
  "aria-describedby"?: string
}

export function ComboboxInput({
  items,
  value,
  onValueChange,
  onBlur,
  placeholder,
  emptyMessage = "No matches found.",
  id,
  name,
  disabled,
  className,
  ...ariaProps
}: ComboboxInputProps) {
  return (
    <Combobox
      items={items}
      value={value || null}
      onValueChange={onValueChange}
      onOpenChange={(open) => {
        if (!open) onBlur?.()
      }}
      name={name}
      disabled={disabled}
      limit={VISIBLE_ITEM_LIMIT}
    >
      <ComboboxTextInput
        id={id}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete="off"
        className={cn(FIELD_CONTROL_CLASS, "h-10.5 w-full px-0 [&_input]:pl-4", className)}
        {...ariaProps}
      />
      <ComboboxContent>
        <ComboboxEmpty>{emptyMessage}</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item} className="py-2">
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
