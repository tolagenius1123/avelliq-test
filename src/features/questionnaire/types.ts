import type { ComponentProps, ComponentType } from "react"

import type { SelectOption } from "@/components/form/select-input"
import type { TextInput } from "@/components/form/text-input"

export type StepField =
  | { kind: "choices"; multiple: boolean; options: readonly SelectOption[] }
  | {
      kind: "input"
      input: { label: string; hint?: string } & Pick<
        ComponentProps<typeof TextInput>,
        "type" | "placeholder" | "inputMode" | "autoComplete" | "maxLength"
      >
    }
  | { kind: "custom"; Fields: ComponentType }

/** One screen of a questionnaire. Choice and input fields are stored under the step's key. */
export interface QuestionnaireStep {
  title: string
  description?: string
  field: StepField
}
