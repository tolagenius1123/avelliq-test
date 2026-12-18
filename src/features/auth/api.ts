import { apiClient } from "@/lib/api/api-client"
import type { LoginFormValues, SignUpFormValues } from "@/schemas/validation-schemas"

import type { AuthRole, AuthUser, UserRole } from "./types"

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

export async function registerAccount(role: AuthRole, values: SignUpFormValues) {
  const { data } = await apiClient.post<AuthUser>(
    `${AUTH_PATH}/register/${role}`,
    {
      fullName: values.fullName,
      email: values.emailAddress,
      password: values.password,
      acceptedTerms: values.agreeToTerms,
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
