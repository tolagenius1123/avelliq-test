import type { StaticImageData } from "next/image"

import slide1 from "@/assets/images/auth/auth-slide-1.webp"
import slide2 from "@/assets/images/auth/auth-slide-2.webp"
import slide3 from "@/assets/images/auth/auth-slide-3.webp"
import slide4 from "@/assets/images/auth/auth-slide-4.webp"
import slide5 from "@/assets/images/auth/auth-slide-5.webp"
import slide6 from "@/assets/images/auth/auth-slide-6.webp"
import { LEGAL_NAV, ROUTES } from "@/config/site"

import type {
  AuthMode,
  AuthRole,
  AuthScreenContent,
  AuthTagline,
  ProfessionalSignUpStage,
  UserRole,
} from "../types"

export const AUTH_SLIDES: { image: StaticImageData; alt: string }[] = [
  { image: slide1, alt: "A caregiver and a mother laughing with a young boy at home" },
  { image: slide2, alt: "A housekeeper arranging pillows on a freshly made bed" },
  { image: slide3, alt: "A dog walker out with a large dog on a snowy street" },
  { image: slide4, alt: "A concierge assistant on a phone call while working on a laptop" },
  { image: slide5, alt: "A caregiver sharing a warm moment with an older woman" },
  { image: slide6, alt: "Two household helpers in aprons caring for houseplants at home" },
]

const CLIENT_TAGLINE: AuthTagline = {
  title: "Find Trusted Care for Your Daily Needs",
  description: "Connect with verified professionals near you.",
}

export const AUTH_CONTENT: Record<AuthMode, Record<AuthRole, AuthScreenContent>> = {
  "sign-up": {
    client: {
      title: "Create Your Account",
      description: "Join thousands of families finding trusted care professionals on Avelliq.",
      tagline: CLIENT_TAGLINE,
    },
    professional: {
      title: "Create Your Professional Account",
      description: "Join our network of verified care professionals across the US.",
      tagline: {
        title: "Build Your Care Career with Avelliq",
        description: "Join a trusted platform connecting you with families who need your skills.",
      },
    },
  },
  "sign-in": {
    client: {
      title: "Sign In to Your Account",
      description: "Welcome back! Enter your credentials to continue.",
      tagline: CLIENT_TAGLINE,
    },
    professional: {
      title: "Sign In to Your Account",
      description: "Welcome back! Access your dashboard and bookings.",
      tagline: {
        title: "Welcome to Avelliq",
        description: "Access your dashboard and manage household care seamlessly.",
      },
    },
  },
}

export const PASSWORD_RECOVERY_TAGLINE = CLIENT_TAGLINE

export const PASSWORD_RECOVERY_CONTENT = {
  forgot: {
    title: "Forgot Your Password?",
    description:
      "Enter the email you signed up with and we'll send you a link to reset your password.",
  },
  sent: {
    title: "Check Your Email",
    description: "Follow the link in the email to choose a new password.",
  },
  reset: {
    title: "Reset Your Password",
    description: "Choose a new password for your Avelliq account.",
  },
  expired: {
    title: "This Link Has Expired",
    description:
      "Password reset links can only be used once and expire after an hour. Please request a new one.",
  },
} satisfies Record<string, { title: string; description: string }>

export const AUTH_ROLE_TABS: { role: AuthRole; label: string }[] = [
  { role: "client", label: "I'm looking for care" },
  { role: "professional", label: "I'm a Professional" },
]

export const AUTH_ROUTES: Record<AuthMode, string> = {
  "sign-in": ROUTES.signIn,
  "sign-up": ROUTES.signUp,
}

// Agencies have no dashboard yet, so they land on the home page.
export const ROLE_LANDING_PAGES: Record<UserRole, string> = {
  CLIENT: ROUTES.dashboard,
  PROFESSIONAL: ROUTES.professionalDashboard,
  AGENCY: ROUTES.home,
  ADMIN: ROUTES.adminDashboard,
}

/** Admins sign in on their own page, away from the public account tabs. */
export const ROLE_SIGN_IN_PAGES: Record<UserRole, string> = {
  CLIENT: ROUTES.signIn,
  PROFESSIONAL: `${ROUTES.signIn}?role=professional`,
  AGENCY: ROUTES.signIn,
  ADMIN: ROUTES.adminSignIn,
}

/** The account role each public sign-in tab accepts. */
export const AUTH_TAB_ACCOUNT_ROLES: Record<AuthRole, UserRole> = {
  client: "CLIENT",
  professional: "PROFESSIONAL",
}

export const ADMIN_SIGN_IN_CONTENT: AuthScreenContent = {
  title: "Admin Sign In",
  description: "Sign in with your Avelliq staff account to manage the platform.",
  tagline: {
    title: "Keep Avelliq Safe and Trusted",
    description: "Review professionals, support families and keep the marketplace running.",
  },
}

export const PROFESSIONAL_SIGN_UP_STAGES: { stage: ProfessionalSignUpStage; label: string }[] = [
  { stage: "personal", label: "Personal" },
  { stage: "professional", label: "Professional" },
]

const legalHref = (title: string) => LEGAL_NAV.find((item) => item.title === title)?.href ?? "#"

export const TERMS_HREF = legalHref("Terms and Conditions")
export const PRIVACY_HREF = legalHref("Privacy Policy")
