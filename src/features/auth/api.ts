import { apiClient } from "@/lib/api/api-client"
import type {
  ClientSignUpFormValues,
  LoginFormValues,
  ProfessionalSignUpFormValues,
} from "@/schemas/validation-schemas"

import type { AuthUser, UserRole } from "./types"

const AUTH_PATH = "/v1/auth"
const PUBLIC = { skipAuthRefresh: true }

export async function login({
  emailAddress,
  password,
  rememberMe,
  role,
}: LoginFormValues & { role: UserRole }) {
  const { data } = await apiClient.post<AuthUser>(
    `${AUTH_PATH}/login`,
    { email: emailAddress, password, rememberMe, role },
    PUBLIC
  )
  return data
}

export async function registerClient(values: ClientSignUpFormValues) {
  const { data } = await apiClient.post<AuthUser>(
    `${AUTH_PATH}/register/client`,
    {
      fullName: values.fullName,
      email: values.emailAddress,
      phoneNumber: values.phoneNumber,
      city: values.city,
      homeAddress: values.homeAddress,
      password: values.password,
      acceptedTerms: values.agreeToTerms,
    },
    PUBLIC
  )
  return data
}

export async function sendEmailVerificationCode(email: string) {
  await apiClient.post(`${AUTH_PATH}/email-verification/code`, { email }, PUBLIC)
}

export async function verifyEmailCode(email: string, code: string) {
  const { data } = await apiClient.post<{ verificationToken: string }>(
    `${AUTH_PATH}/email-verification/verify`,
    { email, code },
    PUBLIC
  )
  return data.verificationToken
}

export async function registerProfessional(
  values: ProfessionalSignUpFormValues,
  emailVerificationToken: string
) {
  const { data } = await apiClient.post<AuthUser>(
    `${AUTH_PATH}/register/professional`,
    {
      emailVerificationToken,
      password: values.password,
      acceptedTermsAndBackgroundCheck: values.agreeToTerms,
      firstName: values.firstName,
      lastName: values.lastName,
      phoneNumber: values.phoneNumber,
      dateOfBirth: values.dateOfBirth,
      city: values.city,
      state: values.state,
      homeAddress: values.homeAddress,
      zipCode: values.zipCode,
      serviceCategory: values.serviceCategory,
      yearsOfExperience: values.yearsOfExperience,
      availability: values.availability,
      certifications: values.certifications,
    },
    PUBLIC
  )
  return data
}

export async function requestPasswordReset(email: string) {
  await apiClient.post(`${AUTH_PATH}/password/forgot`, { email }, PUBLIC)
}

export async function resetPassword(token: string, password: string) {
  await apiClient.post(`${AUTH_PATH}/password/reset`, { token, password }, PUBLIC)
}

export async function getCurrentUser() {
  const { data } = await apiClient.get<AuthUser>(`${AUTH_PATH}/me`)
  return data
}

export async function logout() {
  await apiClient.post(`${AUTH_PATH}/logout`, undefined, PUBLIC)
}
