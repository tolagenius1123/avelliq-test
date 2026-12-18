import type { QuestionnaireStep } from "../types"

// The API accepts only these values (avelliq-server src/questionnaire/questionnaire-options.ts). Change both together.
export const CLIENT_QUESTIONS = {
  supportRecipients: {
    title: "Let's get to know you.",
    description: "Who are you looking to support?",
    field: {
      kind: "choices",
      multiple: true,
      options: [
        { value: "myself", label: "Myself" },
        { value: "family", label: "My family" },
        { value: "children", label: "My children" },
        { value: "parents-or-relatives", label: "My parents or relatives" },
        { value: "household", label: "My household" },
        { value: "someone-else", label: "Someone else" },
      ],
    },
  },
  supportAreas: {
    title: "How may we support you?",
    description: "Select all the areas of your life where you would appreciate assistance.",
    field: {
      kind: "choices",
      multiple: true,
      options: [
        { value: "childcare", label: "Childcare" },
        { value: "senior-support", label: "Senior support" },
        { value: "home-care-organization", label: "Home care & organization" },
        { value: "household-management", label: "Household management" },
        { value: "personal-assistance", label: "Personal assistance" },
        { value: "education-tutoring", label: "Education & tutoring" },
        { value: "pet-care", label: "Pet care" },
        { value: "travel-support", label: "Travel support" },
      ],
    },
  },
  supportFrequency: {
    title: "What does your ideal support look like?",
    description: "Tell us how frequently you anticipate needing assistance.",
    field: {
      kind: "choices",
      multiple: false,
      options: [
        { value: "occasional", label: "Occasional assistance" },
        { value: "weekly", label: "Weekly support" },
        { value: "daily", label: "Daily support" },
        { value: "full-time", label: "Full-time support" },
        { value: "seasonal", label: "Seasonal assistance" },
        { value: "as-needed", label: "As needed" },
        { value: "exploring", label: "I'm still exploring" },
      ],
    },
  },
  involvement: {
    title: "How involved would you like to be?",
    description: "Your experience should reflect your preferences.",
    field: {
      kind: "choices",
      multiple: false,
      options: [
        { value: "self-managed", label: "I prefer to find and manage professionals myself" },
        { value: "recommendations", label: "I would appreciate personalized recommendations" },
        {
          value: "sourcing-interviews",
          label: "I would like assistance with sourcing and interviews",
        },
        {
          value: "coordinated-requests",
          label: "I would like Avelliq to coordinate individual requests",
        },
        { value: "fully-managed", label: "I prefer a fully managed experience" },
      ],
    },
  },
  priorities: {
    title: "What matters most to you?",
    description: "Help us understand your priorities.",
    field: {
      kind: "choices",
      multiple: true,
      options: [
        { value: "trust-safety", label: "Trust and safety" },
        { value: "professional-experience", label: "Professional experience" },
        { value: "consistency", label: "Consistency" },
        { value: "flexibility", label: "Flexibility" },
        { value: "affordability", label: "Affordability" },
        { value: "convenience", label: "Convenience" },
        { value: "privacy-discretion", label: "Privacy and discretion" },
        { value: "specialized-qualifications", label: "Specialized qualifications" },
      ],
    },
  },
  lifeSeasons: {
    title: "What season of life are you in?",
    description: "We can tailor your experience to your current circumstances.",
    field: {
      kind: "choices",
      multiple: true,
      options: [
        { value: "new-baby", label: "Welcoming a new baby" },
        { value: "raising-family", label: "Raising a family" },
        { value: "busy-career", label: "Managing a busy career" },
        { value: "new-home", label: "Moving into a new home" },
        { value: "aging-relatives", label: "Supporting aging relatives" },
        { value: "celebration", label: "Planning a celebration" },
        { value: "traveling", label: "Traveling" },
        { value: "everyday-life", label: "Managing everyday life" },
      ],
    },
  },
  startTimeline: {
    title: "When would you like to begin?",
    description: "We will tailor your next steps accordingly.",
    field: {
      kind: "choices",
      multiple: false,
      options: [
        { value: "as-soon-as-possible", label: "As soon as possible" },
        { value: "next-week", label: "Within the next week" },
        { value: "next-month", label: "Within the next month" },
        { value: "next-three-months", label: "Within the next three months" },
        { value: "exploring", label: "Just exploring" },
      ],
    },
  },
  zipCode: {
    title: "Where is your world?",
    description: "Enter your ZIP code to help us discover support in your area.",
    field: {
      kind: "input",
      input: {
        label: "ZIP code",
        placeholder: "Enter ZIP code",
        inputMode: "numeric",
        autoComplete: "postal-code",
        maxLength: 10,
        hint: "Your exact home address is not required at this stage.",
      },
    },
  },
} as const satisfies Record<string, QuestionnaireStep>

export type ClientQuestionKey = keyof typeof CLIENT_QUESTIONS
