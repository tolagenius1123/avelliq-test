export type AuthMode = "sign-in" | "sign-up"

export type AuthRole = "client" | "professional"

export interface AuthTagline {
  title: string
  description: string
}

export interface AuthScreenContent {
  title: string
  description: string
  tagline: AuthTagline
}

export type ProfessionalSignUpStage = "personal" | "professional"

export type ProfessionalSignUpStep = "account" | "verify" | ProfessionalSignUpStage

export type UserRole = "CLIENT" | "PROFESSIONAL" | "AGENCY" | "ADMIN"

export type ProfessionalApplicationStatus = "PENDING_REVIEW" | "APPROVED" | "REJECTED"

export interface AuthUser {
  id: string
  email: string
  role: UserRole
  displayName: string
  emailVerified: boolean
  applicationStatus: ProfessionalApplicationStatus | null
  /** True while a client still has to answer the questionnaire that opens their dashboard. */
  needsQuestionnaire: boolean
}
