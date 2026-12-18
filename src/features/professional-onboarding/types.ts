import type { SelectOption } from "@/components/form/select-input"

type DetailQuestionKind =
  | { kind: "choice"; options: readonly SelectOption[]; display: "select" | "radio" }
  | { kind: "choices"; options: readonly SelectOption[] }
  | { kind: "scale"; minLabel: string; maxLabel: string }
  | { kind: "number"; min: number; max: number; unit: string }
  | { kind: "text" | "longText"; maxLength: number }

export type DetailQuestion = { name: string; label: string } & DetailQuestionKind

export interface DetailSection {
  id: string
  title: string
  description: string
  note?: string
  questions: readonly DetailQuestion[]
}

/** Saved answers as the API returns them; numbers and scales are numbers, unanswered questions are absent. */
export type ProfessionalDetailsAnswers = Partial<Record<string, string | string[] | number>>

export type ProfessionalDetailsFormValues = Record<string, string | string[]>
