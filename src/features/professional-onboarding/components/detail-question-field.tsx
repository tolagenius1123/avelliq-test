import { FormikCheckboxGroupField } from "@/components/form/formik/formik-checkbox-group-field"
import { FormikInputField } from "@/components/form/formik/formik-input-field"
import { FormikRadioGroupField } from "@/components/form/formik/formik-radio-group-field"
import { FormikSelectField } from "@/components/form/formik/formik-select-field"
import { FormikTextareaField } from "@/components/form/formik/formik-textarea-field"

import { SCALE_OPTIONS } from "../lib/details-form"
import type { DetailQuestion } from "../types"

export function DetailQuestionField({ question }: { question: DetailQuestion }) {
  const { name, label } = question

  switch (question.kind) {
    case "choice":
      return question.display === "select" ? (
        <FormikSelectField
          name={name}
          label={label}
          options={question.options}
          placeholder="Select one"
        />
      ) : (
        <FormikRadioGroupField name={name} legend={label} options={question.options} />
      )
    case "choices":
      return <FormikCheckboxGroupField name={name} legend={label} options={question.options} />
    case "scale":
      return (
        <FormikRadioGroupField
          name={name}
          legend={label}
          options={SCALE_OPTIONS}
          description={`1 is ${question.minLabel}, 5 is ${question.maxLabel}.`}
        />
      )
    case "number":
      return <FormikInputField name={name} label={label} hint={question.unit} inputMode="numeric" />
    case "text":
      return <FormikInputField name={name} label={label} maxLength={question.maxLength} />
    case "longText":
      return (
        <FormikTextareaField name={name} label={label} maxLength={question.maxLength} rows={4} />
      )
  }
}
