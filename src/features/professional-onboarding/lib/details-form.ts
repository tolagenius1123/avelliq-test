import { DETAIL_QUESTIONS } from "../data/detail-sections"
import type {
  DetailQuestion,
  ProfessionalDetailsAnswers,
  ProfessionalDetailsFormValues,
} from "../types"

export const SCALE_OPTIONS = ["1", "2", "3", "4", "5"].map((value) => ({ value, label: value }))

const isNumeric = ({ kind }: DetailQuestion) => kind === "number" || kind === "scale"

export const isAnswered = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value.length > 0 : Boolean(value?.trim())

export function toDetailsFormValues(
  answers: ProfessionalDetailsAnswers
): ProfessionalDetailsFormValues {
  return Object.fromEntries(
    DETAIL_QUESTIONS.map((question) => {
      const answer = answers[question.name]
      if (question.kind === "choices") return [question.name, Array.isArray(answer) ? answer : []]
      return [question.name, answer === undefined ? "" : String(answer)]
    })
  )
}

/** Unanswered questions are left out, so clearing a field removes its saved answer. */
export function toDetailsAnswers(
  values: ProfessionalDetailsFormValues
): ProfessionalDetailsAnswers {
  return Object.fromEntries(
    DETAIL_QUESTIONS.filter(({ name }) => isAnswered(values[name])).map((question) => {
      const value = values[question.name]
      const answer = typeof value === "string" ? value.trim() : value
      return [question.name, isNumeric(question) ? Number(answer) : answer]
    })
  )
}

export const countAnswered = (values: ProfessionalDetailsFormValues) =>
  DETAIL_QUESTIONS.filter(({ name }) => isAnswered(values[name])).length
