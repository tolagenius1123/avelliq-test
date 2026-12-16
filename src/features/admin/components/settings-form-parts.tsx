"use client"

import { useField } from "formik"
import type { LucideIcon } from "lucide-react"
import type { ComponentProps, ReactNode } from "react"

import { FormikInputField } from "@/components/form/formik/formik-input-field"
import { FormikSelectField } from "@/components/form/formik/formik-select-field"
import { Switch } from "@/components/ui/switch"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { cn } from "@/lib/utils"
import type { AdminSettingsFormValues } from "@/schemas/validation-schemas"

type SettingName<TValue> = {
  [Name in keyof AdminSettingsFormValues]: AdminSettingsFormValues[Name] extends TValue
    ? Name
    : never
}[keyof AdminSettingsFormValues]

const CONTROL_CLASS = "border-transparent bg-linen px-4 text-ink-strong md:text-base"

interface SettingsSectionProps {
  icon: LucideIcon
  title: string
  description: string
  children: ReactNode
}

export function SettingsSection({
  icon: Icon,
  title,
  description,
  children,
}: SettingsSectionProps) {
  return (
    <DashboardCard
      role="group"
      aria-label={title}
      className="@container/section gap-4 border-0 px-(--card-spacing) py-4.5"
    >
      <div className="flex items-center gap-3">
        <span className="flex size-9.5 shrink-0 items-center justify-center rounded-[9px] bg-primary/7">
          <Icon aria-hidden="true" strokeWidth={1.5} className="size-5 text-primary" />
        </span>
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="font-heading text-xl leading-[1.2] font-medium text-ink-strong">
            {title}
          </h2>
          <p className="text-sm leading-[1.3] text-muted-foreground">{description}</p>
        </div>
      </div>
      {children}
    </DashboardCard>
  )
}

export function SettingsFieldGrid({ children }: { children: ReactNode }) {
  return <div className="grid items-start gap-4 @md/section:grid-cols-2">{children}</div>
}

const FieldTitle = ({ children }: { children: ReactNode }) => (
  <span className="leading-[1.3] font-normal text-ink-strong">{children}</span>
)

type SettingsInputProps = ComponentProps<typeof FormikInputField> & { name: SettingName<string> }

export function SettingsInput({ label, ...props }: SettingsInputProps) {
  return (
    <FormikInputField
      label={<FieldTitle>{label}</FieldTitle>}
      controlClassName={cn(CONTROL_CLASS, "h-11")}
      {...props}
    />
  )
}

type SettingsSelectProps = ComponentProps<typeof FormikSelectField> & { name: SettingName<string> }

export function SettingsSelect({ label, ...props }: SettingsSelectProps) {
  return (
    <FormikSelectField
      label={<FieldTitle>{label}</FieldTitle>}
      controlClassName={cn(CONTROL_CLASS, "data-[size=default]:h-11")}
      {...props}
    />
  )
}

interface SettingRowProps {
  title: string
  titleId?: string
  description: string
  descriptionId?: string
  children: ReactNode
}

export function SettingRow({
  title,
  titleId,
  description,
  descriptionId,
  children,
}: SettingRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 border-t border-stroke py-2.5 text-sm leading-[1.3]">
      <div className="flex min-w-0 flex-col gap-1">
        <p id={titleId} className="text-ink-strong">
          {title}
        </p>
        <p id={descriptionId} className="text-muted-foreground">
          {description}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">{children}</div>
    </div>
  )
}

interface SettingSwitchProps {
  name: SettingName<boolean>
  title: string
  description: string
}

export function SettingSwitch({ name, title, description }: SettingSwitchProps) {
  const [{ value }, , { setValue }] = useField<boolean>(name)
  const titleId = `setting-${name}`
  const descriptionId = `${titleId}-description`

  return (
    <SettingRow
      title={title}
      titleId={titleId}
      description={description}
      descriptionId={descriptionId}
    >
      <span aria-hidden="true" className={value ? "text-primary" : "text-muted-foreground"}>
        {value ? "On" : "Off"}
      </span>
      <Switch
        size="lg"
        name={name}
        checked={value}
        onCheckedChange={(checked) => setValue(checked)}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="data-unchecked:bg-stroke-subtle"
      />
    </SettingRow>
  )
}
