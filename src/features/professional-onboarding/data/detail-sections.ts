import type { SelectOption } from "@/components/form/select-input"
import { YES_NO_OPTIONS } from "@/features/questionnaire/data/yes-no"

import type { DetailQuestion, DetailSection } from "../types"
import { PROFESSIONAL_SERVICE_OPTIONS } from "./services"

// The API accepts only these values (avelliq-server src/professional-onboarding). Change both together.
const LONG_ANSWER_MAX_LENGTH = 2000
const MAX_RATE = 10_000
const HOURS_IN_WEEK = 168

const EXPERIENCE_LEVEL_OPTIONS: SelectOption[] = [
  { value: "emerging", label: "Less than 1 year (Emerging)" },
  { value: "developing", label: "1 to 2 years (Developing)" },
  { value: "experienced", label: "3 to 5 years (Experienced)" },
  { value: "advanced", label: "6 to 9 years (Advanced)" },
  { value: "established", label: "10+ years (Established)" },
]

const CLIENT_TYPE_OPTIONS: SelectOption[] = [
  { value: "families-young-children", label: "Families with young children" },
  { value: "seniors", label: "Seniors" },
  { value: "special-needs", label: "People with special needs" },
  { value: "busy-professionals", label: "Busy professionals" },
  { value: "high-profile-households", label: "Private or high-profile households" },
  { value: "businesses", label: "Businesses" },
  { value: "pet-owners", label: "Pet owners" },
]

const WORKING_STYLE_OPTIONS: SelectOption[] = [
  { value: "structured", label: "Structured" },
  { value: "flexible", label: "Flexible" },
  { value: "proactive", label: "Proactive" },
  { value: "collaborative", label: "Collaborative" },
  { value: "independent", label: "Independent" },
]

const FEEDBACK_OPTIONS: SelectOption[] = [
  { value: "written", label: "Written" },
  { value: "verbal", label: "Verbal" },
  { value: "scheduled-discussions", label: "Scheduled discussions" },
]

const COMMUNICATION_STYLE_OPTIONS: SelectOption[] = [
  { value: "direct", label: "Direct" },
  { value: "diplomatic", label: "Diplomatic" },
  { value: "detailed", label: "Detailed" },
  { value: "concise", label: "Concise" },
  { value: "adaptable", label: "Adaptable" },
]

const ADVANCE_NOTICE_OPTIONS: SelectOption[] = [
  { value: "same-day", label: "Same day" },
  { value: "24-hours", label: "24 hours" },
  { value: "48-hours", label: "48 hours" },
  { value: "one-week", label: "One week" },
  { value: "two-weeks", label: "Two weeks or more" },
]

const yesNo = (name: string, label: string): DetailQuestion => ({
  name,
  label,
  kind: "choice",
  display: "radio",
  options: YES_NO_OPTIONS,
})

const longAnswer = (name: string, label: string): DetailQuestion => ({
  name,
  label,
  kind: "longText",
  maxLength: LONG_ANSWER_MAX_LENGTH,
})

const rate = (name: string, label: string): DetailQuestion => ({
  name,
  label,
  kind: "number",
  min: 0,
  max: MAX_RATE,
  unit: "US dollars",
})

export const DETAIL_SECTIONS: readonly DetailSection[] = [
  {
    id: "experience",
    title: "Experience",
    description: "Your background and the households you have supported.",
    note: "Résumé and portfolio uploads are coming soon.",
    questions: [
      {
        name: "primaryCategory",
        label: "Which category is your primary profession?",
        kind: "choice",
        display: "select",
        options: PROFESSIONAL_SERVICE_OPTIONS,
      },
      {
        name: "experienceLevel",
        label: "How many years of relevant professional experience do you have?",
        kind: "choice",
        display: "select",
        options: EXPERIENCE_LEVEL_OPTIONS,
      },
      {
        name: "secondaryCategories",
        label: "Which categories are your secondary specialties?",
        kind: "choices",
        options: PROFESSIONAL_SERVICE_OPTIONS,
      },
      {
        name: "paidExperienceYears",
        label: "How many years of paid experience do you have?",
        kind: "number",
        min: 0,
        max: 60,
        unit: "Years",
      },
      {
        name: "currentTitle",
        label: "What is your current or most recent professional title?",
        kind: "text",
        maxLength: 100,
      },
      longAnswer("professionalBackground", "Describe your professional background."),
      longAnswer(
        "recentResponsibilities",
        "What were your responsibilities in your most recent role?"
      ),
      {
        name: "clientTypes",
        label: "What types of clients have you previously supported?",
        kind: "choices",
        options: CLIENT_TYPE_OPTIONS,
      },
      yesNo("multipleHouseholds", "Have you worked with multiple households simultaneously?"),
      yesNo("highProfileHouseholds", "Have you worked in private or high-profile households?"),
      yesNo("corporateClients", "Have you worked with businesses or corporate clients?"),
      yesNo("supervisedProfessionals", "Have you supervised other professionals?"),
      yesNo("leadershipRole", "Have you held a leadership or management position?"),
      longAnswer("greatestAccomplishment", "What is your greatest professional accomplishment?"),
      longAnswer("distinguishingQualities", "What distinguishes you from other professionals?"),
      longAnswer("developingSkills", "What skills are you currently developing?"),
    ],
  },
  {
    id: "working-style",
    title: "Working style",
    description: "How you like to work, communicate and grow.",
    questions: [
      {
        name: "workingStyles",
        label: "How would you describe your working style?",
        kind: "choices",
        options: WORKING_STYLE_OPTIONS,
      },
      {
        name: "communicationStyle",
        label: "How would you describe your communication style?",
        kind: "choice",
        display: "radio",
        options: COMMUNICATION_STYLE_OPTIONS,
      },
      {
        name: "autonomyPreference",
        label: "Do you prefer detailed instructions or greater autonomy?",
        kind: "scale",
        minLabel: "detailed instructions",
        maxLabel: "greater autonomy",
      },
      {
        name: "initiativeComfort",
        label: "How comfortable are you taking initiative?",
        kind: "scale",
        minLabel: "not comfortable",
        maxLabel: "very comfortable",
      },
      {
        name: "feedbackPreferences",
        label: "How do you prefer to receive feedback?",
        kind: "choices",
        options: FEEDBACK_OPTIONS,
      },
      longAnswer("unexpectedChanges", "How do you respond to unexpected changes?"),
      longAnswer("constructiveCriticism", "How do you handle constructive criticism?"),
      longAnswer("stressManagement", "How do you manage stressful situations?"),
      longAnswer("prioritization", "How do you prioritize competing responsibilities?"),
    ],
  },
  {
    id: "availability",
    title: "Availability",
    description: "The workload and bookings that suit you.",
    questions: [
      {
        name: "minWeeklyHours",
        label: "What is your minimum preferred weekly workload?",
        kind: "number",
        min: 0,
        max: HOURS_IN_WEEK,
        unit: "Hours per week",
      },
      {
        name: "maxWeeklyHours",
        label: "What is your maximum preferred weekly workload?",
        kind: "number",
        min: 0,
        max: HOURS_IN_WEEK,
        unit: "Hours per week",
      },
      {
        name: "minBookingHours",
        label: "What is your minimum booking duration?",
        kind: "number",
        min: 1,
        max: 24,
        unit: "Hours",
      },
      {
        name: "advanceNotice",
        label: "How much advance notice do you require?",
        kind: "choice",
        display: "select",
        options: ADVANCE_NOTICE_OPTIONS,
      },
      {
        name: "publicHolidays",
        label: "Are you available on public holidays?",
        kind: "choice",
        display: "radio",
        options: [...YES_NO_OPTIONS, { value: "conditional", label: "Conditional" }],
      },
      yesNo("lastMinuteRequests", "Are you available for last-minute requests?"),
      yesNo("backupAssignments", "Are you interested in backup assignments?"),
      yesNo("multipleClients", "Are you open to working with multiple clients?"),
      {
        name: "schedulingRestrictions",
        label: "Do you have any recurring scheduling restrictions?",
        kind: "longText",
        maxLength: 500,
      },
    ],
  },
  {
    id: "transportation",
    title: "Transportation and travel",
    description: "Getting to work, and how far you are willing to go.",
    questions: [
      yesNo("reliableTransportation", "Do you have reliable transportation?"),
      {
        name: "driversLicense",
        label: "Do you have a valid driver's license, if required for your selected services?",
        kind: "choice",
        display: "radio",
        options: [...YES_NO_OPTIONS, { value: "not-applicable", label: "N/A" }],
      },
      yesNo("driveClientVehicle", "Are you willing to drive a client's vehicle?"),
      yesNo(
        "transportClients",
        "Are you willing to transport clients, children or pets where applicable?"
      ),
      yesNo("domesticTravel", "Are you open to domestic travel assignments?"),
      yesNo("internationalTravel", "Are you open to international travel assignments?"),
      yesNo("relocation", "Are you willing to relocate for the right opportunity?"),
      yesNo("remoteOpportunities", "Are you interested in remote opportunities where applicable?"),
    ],
  },
  {
    id: "rates",
    title: "Rates",
    description: "Your rates for special bookings, and the support you would like with pay.",
    questions: [
      rate("overnightRate", "What is your overnight rate, if applicable?"),
      rate("holidayRate", "What is your holiday rate?"),
      rate("shortNoticeRate", "What is your short-notice rate?"),
      {
        name: "negotiationComfort",
        label: "How comfortable are you negotiating compensation?",
        kind: "scale",
        minLabel: "not comfortable",
        maxLabel: "very comfortable",
      },
      yesNo("rateAssistance", "Would you like assistance determining your rates?"),
      yesNo("offerReviewAssistance", "Would you like assistance reviewing compensation offers?"),
    ],
  },
]

export const DETAIL_QUESTIONS = DETAIL_SECTIONS.flatMap(({ questions }) => questions)
