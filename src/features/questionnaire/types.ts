import type { SelectOption } from "@/components/form/select-input"

interface QuestionContent {
  title: string
  description: string
}

export interface ChoiceQuestion extends QuestionContent {
  kind: "multiple" | "single"
  options: readonly SelectOption[]
}

export interface ZipCodeQuestion extends QuestionContent {
  kind: "zip-code"
}

export type Question = ChoiceQuestion | ZipCodeQuestion
