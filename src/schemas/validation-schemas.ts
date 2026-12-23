import * as yup from "yup"

import { US_STATE_OPTIONS } from "@/features/auth/data/options"
import {
  CANCELLATION_WINDOW_OPTIONS,
  CURRENCY_OPTIONS,
  MINIMUM_NOTICE_OPTIONS,
  TIME_ZONE_OPTIONS,
} from "@/features/admin/data/settings-options"
import type { BookingStep } from "@/features/booking-flow/types"
import {
  HOURS_PER_SESSION_OPTIONS,
  NUMBER_OF_CHILDREN_OPTIONS,
  TIME_OF_DAY_OPTIONS,
} from "@/features/care-request/data/options"
import { CARE_CATEGORIES, getCareTypes } from "@/features/professionals/data/categories"
import type { CareCategorySlug } from "@/features/professionals/types"
import { DETAIL_QUESTIONS } from "@/features/professional-onboarding/data/detail-sections"
import type { RegistrationStepKey } from "@/features/professional-onboarding/data/registration-steps"
import { PROFESSIONAL_SERVICE_OPTIONS } from "@/features/professional-onboarding/data/services"
import { SCALE_OPTIONS } from "@/features/professional-onboarding/lib/details-form"
import type { DetailQuestion } from "@/features/professional-onboarding/types"
import {
  CLIENT_QUESTIONS,
  type ClientQuestionKey,
} from "@/features/questionnaire/data/client-questions"
import { YES_NO_OPTIONS } from "@/features/questionnaire/data/yes-no"
import { SERVICE_OPTIONS } from "@/features/services/data/service-options"
import { optionValues } from "@/lib/options"
import { PHONE_PATTERN, ZIP_CODE_PATTERN } from "@/lib/patterns"

const MIN_PASSWORD_LENGTH = 8

const requiredText = (message: string) => yup.string().trim().required(message)

const emailAddress = yup
  .string()
  .trim()
  .email("Enter a valid email address.")
  .required("Email address is required.")

const newPassword = yup
  .string()
  .required("Password is required.")
  .min(MIN_PASSWORD_LENGTH, `Use at least ${MIN_PASSWORD_LENGTH} characters.`)
  .matches(/[A-Za-z]/, "Include at least one letter.")
  .matches(/\d/, "Include at least one number.")

const confirmPassword = yup
  .string()
  .required("Please confirm your password.")
  .oneOf([yup.ref("password")], "Passwords do not match.")

const phoneNumber = requiredText("Phone number is required.").matches(
  PHONE_PATTERN,
  "Enter a valid phone number."
)

const zipCode = requiredText("Zip code is required.").matches(
  ZIP_CODE_PATTERN,
  "Enter a valid zip code."
)

const oneOfOptions = (values: string[], message: string) =>
  yup.string().required(message).oneOf(values, message)

const acceptance = (message: string) => yup.boolean().required(message).oneOf([true], message)

export const forgotPasswordValidationSchema = yup.object({ emailAddress })

export const resetPasswordValidationSchema = yup.object({
  password: newPassword,
  confirmPassword,
})

export const loginValidationSchema = yup.object({
  emailAddress,
  password: yup.string().required("Password is required."),
  rememberMe: yup.boolean().default(false),
})

export const signUpValidationSchema = yup.object({
  fullName: requiredText("Full name is required.").min(2, "Please enter your full name."),
  emailAddress,
  password: newPassword,
  confirmPassword,
  agreeToTerms: acceptance("Please accept the Terms of Service and Privacy Policy."),
})

function isTodayOrLater(value: string | undefined) {
  if (!value) return false
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return date >= today
}

export const careRequestValidationSchema = yup.object({
  serviceType: oneOfOptions(optionValues(SERVICE_OPTIONS), "Select a service type."),
  hoursPerSession: oneOfOptions(
    optionValues(HOURS_PER_SESSION_OPTIONS),
    "Select how many hours you need."
  ),
  numberOfChildren: oneOfOptions(
    optionValues(NUMBER_OF_CHILDREN_OPTIONS),
    "Select how many children."
  ),
  childrenAges: yup.string().trim().max(100, "Keep this under 100 characters.").default(""),
  location: requiredText("Location is required.").max(100, "Keep this under 100 characters."),
  startDate: yup
    .string()
    .required("Preferred start date is required.")
    .test("not-in-past", "Choose today or a future date.", isTodayOrLater),
  timeOfDay: yup
    .array(yup.string().required().oneOf(optionValues(TIME_OF_DAY_OPTIONS)))
    .min(1, "Select at least one time of day.")
    .required(),
  specialRequirements: yup
    .string()
    .trim()
    .max(1000, "Keep this under 1000 characters.")
    .default(""),
})

export const careRequestApplicationSchema = yup.object({
  message: yup.string().trim().max(500, "Keep this under 500 characters.").default(""),
})

export type CareRequestApplicationValues = yup.InferType<typeof careRequestApplicationSchema>

const scheduleDate = yup
  .string()
  .required("Choose a date.")
  .test("not-in-past", "Choose today or a future date.", isTodayOrLater)

const END_TIME_REQUIRED = "Choose an end time."
const END_AFTER_START = "End time must be after the start time."
const isAfter = (startTime: string) => (value?: string) => Boolean(value && value > startTime)

export const rescheduleValidationSchema = yup.object({
  date: scheduleDate,
  startTime: yup.string().required("Choose a start time."),
})

export type RescheduleFormValues = yup.InferType<typeof rescheduleValidationSchema>

const bookingScheduleSchema = rescheduleValidationSchema.shape({
  endTime: yup
    .string()
    .required(END_TIME_REQUIRED)
    .when("startTime", ([startTime], schema) =>
      schema.test("after-start", END_AFTER_START, isAfter(startTime))
    ),
})

export const BLOCK_TYPES = ["full-day", "specific-hours"] as const

export const blockTimeValidationSchema = yup.object({
  blockType: yup.string().required().oneOf(BLOCK_TYPES),
  date: scheduleDate,
  startTime: yup
    .string()
    .default("")
    .when("blockType", {
      is: "specific-hours",
      then: (schema) => schema.required("Choose a start time."),
    }),
  endTime: yup
    .string()
    .default("")
    .when(["blockType", "startTime"], ([blockType, startTime], schema) =>
      blockType === "specific-hours"
        ? schema
            .required(END_TIME_REQUIRED)
            .test("after-start", END_AFTER_START, isAfter(startTime))
        : schema
    ),
})

const bookingCareSchema = yup.object({
  recipient: requiredText("Tell us who needs care.").max(80, "Keep this under 80 characters."),
  careService: yup.string().required("Select a care service."),
  address: requiredText("House address is required."),
  city: requiredText("City is required."),
  zipCode,
  contactName: requiredText("Contact name is required."),
  contactPhone: phoneNumber,
  notes: yup.string().trim().max(500, "Keep this under 500 characters.").default(""),
})

export const BOOKING_SCHEMAS = {
  schedule: bookingScheduleSchema,
  care: bookingCareSchema,
  payment: yup.object({}),
  review: yup.object({}),
} satisfies Record<BookingStep, yup.AnyObjectSchema>

/** Card details are collected by Stripe's payment form, outside Formik. */
export type BookingFormValues = yup.InferType<typeof bookingScheduleSchema> &
  yup.InferType<typeof bookingCareSchema>

const choices = (options: readonly { value: string }[], message: string) =>
  yup
    .array(yup.string().required().oneOf(optionValues(options)))
    .min(1, message)
    .required(message)

const questionnaireSchema = yup.object({
  supportRecipients: choices(
    CLIENT_QUESTIONS.supportRecipients.field.options,
    "Select who you are looking to support."
  ),
  supportAreas: choices(
    CLIENT_QUESTIONS.supportAreas.field.options,
    "Select at least one area of support."
  ),
  supportFrequency: oneOfOptions(
    optionValues(CLIENT_QUESTIONS.supportFrequency.field.options),
    "Select how often you need support."
  ),
  involvement: oneOfOptions(
    optionValues(CLIENT_QUESTIONS.involvement.field.options),
    "Select how involved you would like to be."
  ),
  priorities: choices(CLIENT_QUESTIONS.priorities.field.options, "Select at least one priority."),
  lifeSeasons: choices(
    CLIENT_QUESTIONS.lifeSeasons.field.options,
    "Select at least one season of life."
  ),
  startTimeline: oneOfOptions(
    optionValues(CLIENT_QUESTIONS.startTimeline.field.options),
    "Select when you would like to begin."
  ),
  zipCode,
} satisfies Record<ClientQuestionKey, yup.Schema>)

export const QUESTIONNAIRE_SCHEMAS: Record<ClientQuestionKey, yup.AnyObjectSchema> = {
  supportRecipients: questionnaireSchema.pick(["supportRecipients"]),
  supportAreas: questionnaireSchema.pick(["supportAreas"]),
  supportFrequency: questionnaireSchema.pick(["supportFrequency"]),
  involvement: questionnaireSchema.pick(["involvement"]),
  priorities: questionnaireSchema.pick(["priorities"]),
  lifeSeasons: questionnaireSchema.pick(["lifeSeasons"]),
  startTimeline: questionnaireSchema.pick(["startTimeline"]),
  zipCode: questionnaireSchema.pick(["zipCode"]),
}

export type QuestionnaireFormValues = yup.InferType<typeof questionnaireSchema>

const mustAnswerYes = (message: string) =>
  yup
    .string()
    .required("Select yes or no.")
    .test("is-yes", message, (value) => value === "yes")

const professionalRegistrationSchema = yup.object({
  legalName: requiredText("Enter your full legal name.")
    .min(2, "Enter your full legal name.")
    .max(150, "Keep this under 150 characters."),
  phoneNumber,
  state: oneOfOptions(optionValues(US_STATE_OPTIONS), "Select your state."),
  city: requiredText("Select your city."),
  zipCode,
  isAdult: mustAnswerYes("You must be 18 or older to join Avelliq."),
  services: choices(PROFESSIONAL_SERVICE_OPTIONS, "Select at least one service."),
  hasQualifications: oneOfOptions(optionValues(YES_NO_OPTIONS), "Select yes or no."),
  screeningConsent: mustAnswerYes(
    "Identity verification and background screening are required to join Avelliq."
  ),
  informationConfirmed: acceptance("Confirm that your information is accurate."),
  privacyAcknowledged: acceptance("Acknowledge the Privacy Policy to continue."),
})

export const PROFESSIONAL_REGISTRATION_SCHEMAS: Record<RegistrationStepKey, yup.AnyObjectSchema> = {
  legalName: professionalRegistrationSchema.pick(["legalName"]),
  phoneNumber: professionalRegistrationSchema.pick(["phoneNumber"]),
  location: professionalRegistrationSchema.pick(["state", "city", "zipCode"]),
  isAdult: professionalRegistrationSchema.pick(["isAdult"]),
  services: professionalRegistrationSchema.pick(["services"]),
  hasQualifications: professionalRegistrationSchema.pick(["hasQualifications"]),
  screeningConsent: professionalRegistrationSchema.pick(["screeningConsent"]),
  acknowledgment: professionalRegistrationSchema.pick([
    "informationConfirmed",
    "privacyAcknowledged",
  ]),
}

export type ProfessionalRegistrationFormValues = yup.InferType<
  typeof professionalRegistrationSchema
>

export type LoginFormValues = yup.InferType<typeof loginValidationSchema>
export type SignUpFormValues = yup.InferType<typeof signUpValidationSchema>
export type ForgotPasswordFormValues = yup.InferType<typeof forgotPasswordValidationSchema>
export type ResetPasswordFormValues = yup.InferType<typeof resetPasswordValidationSchema>
const optionalText = (max: number) =>
  yup.string().trim().max(max, `Keep this under ${max} characters.`).default("")

export const clientProfileValidationSchema = yup.object({
  fullName: requiredText("Full name is required.")
    .min(2, "Please enter your full name.")
    .max(100, "Keep this under 100 characters."),
  phoneNumber: yup.string().trim().default("").matches(PHONE_PATTERN, {
    message: "Enter a valid phone number.",
    excludeEmptyString: true,
  }),
  city: optionalText(100),
  homeAddress: optionalText(200),
})

export type ClientProfileFormValues = yup.InferType<typeof clientProfileValidationSchema>

/** A blank field or a whole number in [min, max]; inputs hold strings until the form is sent. */
const optionalWholeNumber = (min: number, max: number, message: string) =>
  yup
    .string()
    .trim()
    .default("")
    .test("whole-number", message, (value) => {
      if (!value) return true
      const number = Number(value)
      return Number.isInteger(number) && number >= min && number <= max
    })

/** A profile can be saved part-filled; the server decides when it is complete enough to list. */
export const professionalListingValidationSchema = yup.object({
  serviceCategory: oneOfOptions(
    CARE_CATEGORIES.map(({ slug }) => slug),
    "Select a service category."
  ),
  careType: yup
    .string()
    .default("")
    .test("in-category", "Choose a care type from your service category.", function (value) {
      const category = this.parent.serviceCategory as CareCategorySlug
      return !value || getCareTypes(category).includes(value)
    }),
  roleTitle: optionalText(60),
  hourlyRate: optionalWholeNumber(5, 500, "Enter a whole dollar amount from $5 to $500."),
  experienceYears: optionalWholeNumber(0, 60, "Enter a whole number of years, up to 60."),
  availableDays: yup.array(yup.string().required()).default([]),
  serviceArea: optionalText(100),
  headline: optionalText(120),
  tagline: optionalText(160),
  about: optionalText(1500),
  likes: optionalText(500),
  dislikes: optionalText(500),
  pitch: optionalText(1000),
})

export type ProfessionalListingFormValues = yup.InferType<
  typeof professionalListingValidationSchema
>

export type CareRequestFormValues = yup.InferType<typeof careRequestValidationSchema>
export type BlockTimeFormValues = yup.InferType<typeof blockTimeValidationSchema>

export const createCareRequestInitialValues = (serviceType = ""): CareRequestFormValues => ({
  serviceType,
  hoursPerSession: "",
  numberOfChildren: "",
  childrenAges: "",
  location: "",
  startDate: "",
  timeOfDay: [],
  specialRequirements: "",
})

export const LOGIN_INITIAL_VALUES: LoginFormValues = {
  emailAddress: "",
  password: "",
  rememberMe: false,
}

export const SIGN_UP_INITIAL_VALUES: SignUpFormValues = {
  fullName: "",
  emailAddress: "",
  password: "",
  confirmPassword: "",
  agreeToTerms: false,
}

export const QUESTIONNAIRE_INITIAL_VALUES: QuestionnaireFormValues = {
  supportRecipients: [],
  supportAreas: [],
  supportFrequency: "",
  involvement: "",
  priorities: [],
  lifeSeasons: [],
  startTimeline: "",
  zipCode: "",
}

export const PROFESSIONAL_REGISTRATION_INITIAL_VALUES: ProfessionalRegistrationFormValues = {
  legalName: "",
  phoneNumber: "",
  state: "",
  city: "",
  zipCode: "",
  isAdult: "",
  services: [],
  hasQualifications: "",
  screeningConsent: "",
  informationConfirmed: false,
  privacyAcknowledged: false,
}

export const FORGOT_PASSWORD_INITIAL_VALUES: ForgotPasswordFormValues = {
  emailAddress: "",
}

export const RESET_PASSWORD_INITIAL_VALUES: ResetPasswordFormValues = {
  password: "",
  confirmPassword: "",
}

export const BLOCK_TIME_INITIAL_VALUES: BlockTimeFormValues = {
  blockType: "full-day",
  date: "",
  startTime: "",
  endTime: "",
}

export const REVIEW_COMMENT_MAX_LENGTH = 1000

export const reviewValidationSchema = yup.object({
  rating: yup.number().required().min(1, "Choose a rating.").max(5),
  comment: yup
    .string()
    .trim()
    .max(REVIEW_COMMENT_MAX_LENGTH, `Keep this under ${REVIEW_COMMENT_MAX_LENGTH} characters.`)
    .default(""),
})

export type ReviewFormValues = yup.InferType<typeof reviewValidationSchema>

export const REVIEW_TEXT_MAX_LENGTH = 500

const reviewTextSchema = (requiredMessage: string) =>
  yup.object({
    text: yup
      .string()
      .trim()
      .required(requiredMessage)
      .max(REVIEW_TEXT_MAX_LENGTH, `Keep this under ${REVIEW_TEXT_MAX_LENGTH} characters.`),
  })

export const reviewReplyValidationSchema = reviewTextSchema("Write a response before posting.")
export const reviewReportValidationSchema = reviewTextSchema("Tell us what's wrong with it.")

export type ReviewTextFormValues = yup.InferType<typeof reviewReplyValidationSchema>

export const adminSettingsValidationSchema = yup.object({
  workspaceName: requiredText("Workspace name is required.").max(
    80,
    "Keep this under 80 characters."
  ),
  supportEmail: emailAddress,
  timeZone: oneOfOptions(optionValues(TIME_ZONE_OPTIONS), "Select a time zone."),
  currency: oneOfOptions(optionValues(CURRENCY_OPTIONS), "Select a currency."),
  minimumNoticeHours: oneOfOptions(
    optionValues(MINIMUM_NOTICE_OPTIONS),
    "Select a minimum booking notice."
  ),
  cancellationWindowHours: oneOfOptions(
    optionValues(CANCELLATION_WINDOW_OPTIONS),
    "Select a cancellation window."
  ),
  requireConfirmation: yup.boolean().required(),
  notifyBookingUpdates: yup.boolean().required(),
  notifyPaymentExceptions: yup.boolean().required(),
  sendWeeklySummary: yup.boolean().required(),
  requireTwoFactor: yup.boolean().required(),
  sendSignInAlerts: yup.boolean().required(),
})

export type AdminSettingsFormValues = yup.InferType<typeof adminSettingsValidationSchema>

function detailAnswerSchema(question: DetailQuestion) {
  switch (question.kind) {
    case "choice":
      return yup
        .string()
        .default("")
        .oneOf(["", ...optionValues(question.options)])
    case "choices":
      return yup.array(yup.string().required().oneOf(optionValues(question.options))).default([])
    case "scale":
      return yup
        .string()
        .default("")
        .oneOf(["", ...optionValues(SCALE_OPTIONS)])
    case "number":
      return optionalWholeNumber(
        question.min,
        question.max,
        `Enter a whole number from ${question.min} to ${question.max}.`
      )
    case "text":
    case "longText":
      return optionalText(question.maxLength)
  }
}

export const professionalDetailsValidationSchema = yup
  .object(
    Object.fromEntries(
      DETAIL_QUESTIONS.map((question) => [question.name, detailAnswerSchema(question)])
    )
  )
  .test("workload-range", function ({ minWeeklyHours, maxWeeklyHours }) {
    if (!minWeeklyHours || !maxWeeklyHours || Number(maxWeeklyHours) >= Number(minWeeklyHours)) {
      return true
    }
    return this.createError({
      path: "maxWeeklyHours",
      message: "Your maximum weekly workload must be at least your minimum.",
    })
  })
