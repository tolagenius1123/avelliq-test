import * as yup from "yup"

import {
  AVAILABILITY_OPTIONS,
  EXPERIENCE_OPTIONS,
  US_STATE_OPTIONS,
} from "@/features/auth/data/options"
import {
  CANCELLATION_WINDOW_OPTIONS,
  CURRENCY_OPTIONS,
  MINIMUM_NOTICE_OPTIONS,
  TIME_ZONE_OPTIONS,
} from "@/features/admin/data/settings-options"
import type { ProfessionalSignUpStep } from "@/features/auth/types"
import type { BookingStep } from "@/features/booking-flow/types"
import {
  HOURS_PER_SESSION_OPTIONS,
  NUMBER_OF_CHILDREN_OPTIONS,
  TIME_OF_DAY_OPTIONS,
} from "@/features/care-request/data/options"
import { CARE_CATEGORIES, getCareTypes } from "@/features/professionals/data/categories"
import type { CareCategorySlug } from "@/features/professionals/types"
import { QUESTIONS, type QuestionKey } from "@/features/questionnaire/data/questions"
import { SERVICE_OPTIONS } from "@/features/services/data/service-options"
import { optionValues } from "@/lib/options"
import {
  PHONE_PATTERN,
  VERIFICATION_CODE_LENGTH,
  VERIFICATION_CODE_PATTERN,
  ZIP_CODE_PATTERN,
} from "@/lib/patterns"

const MINIMUM_AGE = 18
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

function isAtLeastAge(value: string | undefined, age: number) {
  if (!value) return false
  const birthDate = new Date(`${value}T00:00:00`)
  if (Number.isNaN(birthDate.getTime())) return false
  const cutoff = new Date()
  cutoff.setFullYear(cutoff.getFullYear() - age)
  return birthDate <= cutoff
}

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

export const clientSignUpValidationSchema = yup.object({
  fullName: requiredText("Full name is required.").min(2, "Please enter your full name."),
  emailAddress,
  password: newPassword,
  confirmPassword,
  agreeToTerms: acceptance("Please accept the Terms of Service and Privacy Policy."),
})

const professionalAccountSchema = yup.object({
  emailAddress,
  password: newPassword,
  agreeToTerms: acceptance(
    "Please accept the terms and consent to a background check to continue."
  ),
})

const professionalVerifySchema = yup.object({
  verificationCode: requiredText(
    `Enter the ${VERIFICATION_CODE_LENGTH} digit code from your email.`
  ).matches(
    VERIFICATION_CODE_PATTERN,
    `Enter the ${VERIFICATION_CODE_LENGTH} digit code from your email.`
  ),
})

const professionalPersonalSchema = yup.object({
  firstName: requiredText("First name is required."),
  lastName: requiredText("Last name is required."),
  phoneNumber,
  dateOfBirth: yup
    .string()
    .required("Date of birth is required.")
    .test("minimum-age", `You must be at least ${MINIMUM_AGE} years old.`, (value) =>
      isAtLeastAge(value, MINIMUM_AGE)
    ),
  state: oneOfOptions(optionValues(US_STATE_OPTIONS), "Select your state."),
  city: requiredText("Select your city."),
  homeAddress: requiredText("Home address is required."),
  zipCode,
})

const professionalDetailsSchema = yup.object({
  serviceCategory: oneOfOptions(optionValues(SERVICE_OPTIONS), "Select a service category."),
  yearsOfExperience: oneOfOptions(optionValues(EXPERIENCE_OPTIONS), "Select your experience."),
  availability: oneOfOptions(optionValues(AVAILABILITY_OPTIONS), "Select your availability."),
  certifications: yup.string().trim().max(300, "Keep this under 300 characters.").default(""),
})

export const PROFESSIONAL_SIGN_UP_SCHEMAS = {
  account: professionalAccountSchema,
  verify: professionalVerifySchema,
  personal: professionalPersonalSchema,
  professional: professionalDetailsSchema,
} satisfies Record<ProfessionalSignUpStep, yup.AnyObjectSchema>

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
  location: requiredText("Location is required."),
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
    QUESTIONS.supportRecipients.options,
    "Select who you are looking to support."
  ),
  supportAreas: choices(QUESTIONS.supportAreas.options, "Select at least one area of support."),
  supportFrequency: oneOfOptions(
    optionValues(QUESTIONS.supportFrequency.options),
    "Select how often you need support."
  ),
  involvement: oneOfOptions(
    optionValues(QUESTIONS.involvement.options),
    "Select how involved you would like to be."
  ),
  priorities: choices(QUESTIONS.priorities.options, "Select at least one priority."),
  lifeSeasons: choices(QUESTIONS.lifeSeasons.options, "Select at least one season of life."),
  startTimeline: oneOfOptions(
    optionValues(QUESTIONS.startTimeline.options),
    "Select when you would like to begin."
  ),
  zipCode,
} satisfies Record<QuestionKey, yup.Schema>)

export const QUESTIONNAIRE_SCHEMAS: Record<QuestionKey, yup.AnyObjectSchema> = {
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

export type LoginFormValues = yup.InferType<typeof loginValidationSchema>
export type ClientSignUpFormValues = yup.InferType<typeof clientSignUpValidationSchema>
export type ForgotPasswordFormValues = yup.InferType<typeof forgotPasswordValidationSchema>
export type ResetPasswordFormValues = yup.InferType<typeof resetPasswordValidationSchema>
export type ProfessionalSignUpFormValues = yup.InferType<typeof professionalAccountSchema> &
  yup.InferType<typeof professionalVerifySchema> &
  yup.InferType<typeof professionalPersonalSchema> &
  yup.InferType<typeof professionalDetailsSchema>

const optionalText = (max: number) =>
  yup.string().trim().max(max, `Keep this under ${max} characters.`).default("")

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

export const CLIENT_SIGN_UP_INITIAL_VALUES: ClientSignUpFormValues = {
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

export const PROFESSIONAL_SIGN_UP_INITIAL_VALUES: ProfessionalSignUpFormValues = {
  firstName: "",
  lastName: "",
  emailAddress: "",
  phoneNumber: "",
  dateOfBirth: "",
  city: "",
  state: "",
  homeAddress: "",
  zipCode: "",
  serviceCategory: "",
  yearsOfExperience: "",
  availability: "",
  certifications: "",
  password: "",
  agreeToTerms: false,
  verificationCode: "",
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

export const REVIEW_REPLY_MAX_LENGTH = 500

export const reviewReplyValidationSchema = yup.object({
  reply: yup
    .string()
    .trim()
    .required("Write a response before posting.")
    .max(REVIEW_REPLY_MAX_LENGTH, `Keep this under ${REVIEW_REPLY_MAX_LENGTH} characters.`),
})

export type ReviewReplyFormValues = yup.InferType<typeof reviewReplyValidationSchema>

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
