import { YES_NO_OPTIONS } from "@/features/questionnaire/data/yes-no"
import type { QuestionnaireStep } from "@/features/questionnaire/types"

import { AcknowledgmentFields } from "../components/acknowledgment-fields"
import { LocationFields } from "../components/location-fields"
import { PROFESSIONAL_SERVICE_OPTIONS } from "./services"

const yesOrNo = { kind: "choices", multiple: false, options: YES_NO_OPTIONS } as const

export const REGISTRATION_STEPS = {
  legalName: {
    title: "What is your full legal name?",
    description:
      "Join a community of professionals dedicated to exceptional service. Complete the following information to begin your registration.",
    field: {
      kind: "input",
      input: { label: "Full legal name", autoComplete: "name", maxLength: 150 },
    },
  },
  phoneNumber: {
    title: "What is your phone number?",
    field: {
      kind: "input",
      input: {
        label: "Phone number",
        type: "tel",
        placeholder: "(555) 123-4567",
        autoComplete: "tel",
      },
    },
  },
  location: {
    title: "Where are you located?",
    description: "City, state and ZIP code.",
    field: { kind: "custom", Fields: LocationFields },
  },
  isAdult: { title: "Are you 18 years of age or older?", field: yesOrNo },
  services: {
    title: "Which professional services are you interested in providing?",
    field: { kind: "choices", multiple: true, options: PROFESSIONAL_SERVICE_OPTIONS },
  },
  hasQualifications: {
    title: "Do you currently hold any professional qualifications, licenses or certifications?",
    field: yesOrNo,
  },
  screeningConsent: {
    title:
      "Are you willing to undergo the applicable identity verification and background screening required to join Avelliq?",
    field: yesOrNo,
  },
  acknowledgment: {
    title: "Acknowledgment",
    field: { kind: "custom", Fields: AcknowledgmentFields },
  },
} as const satisfies Record<string, QuestionnaireStep>

export type RegistrationStepKey = keyof typeof REGISTRATION_STEPS
