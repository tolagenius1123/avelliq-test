import { FormikChoiceCardsField } from "@/components/form/formik/formik-choice-cards-field"
import { FormikInputField } from "@/components/form/formik/formik-input-field"

import type { StepField } from "../types"

interface QuestionnaireStepFieldProps {
  name: string
  field: StepField
}

export function QuestionnaireStepField({ name, field }: QuestionnaireStepFieldProps) {
  switch (field.kind) {
    case "choices":
      return (
        <FormikChoiceCardsField
          key={name}
          name={name}
          legend={field.multiple ? "Select all that apply" : "Select one option"}
          options={field.options}
          multiple={field.multiple}
        />
      )
    case "input":
      return <FormikInputField key={name} name={name} {...field.input} />
    case "custom":
      return <field.Fields />
  }
}
