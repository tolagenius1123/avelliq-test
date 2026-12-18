import { getCategoryLabel } from "@/features/professionals/data/categories"
import type { CareCategorySlug } from "@/features/professionals/types"
import { apiClient } from "@/lib/api/api-client"
import { parseLocalDateTime } from "@/lib/date"
import type { CareRequestFormValues } from "@/schemas/validation-schemas"

import type {
  CareRequest,
  CareRequestApplicant,
  CareRequestPage,
  ClientCareRequest,
  ClientCareRequestDetail,
  ProfessionalCareRequest,
  ProfessionalCareRequestPage,
  ProfessionalCareRequestView,
} from "./types"

type Dated<T, Keys extends keyof T> = Omit<T, Keys> & { [Key in Keys]: string }

type CareRequestResponse<T extends CareRequest> = Omit<
  Dated<T, "startDate" | "postedAt">,
  "category" | "service"
> & { serviceCategory: CareCategorySlug }

type ApplicantResponse = Dated<CareRequestApplicant, "appliedAt">

type ClientDetailResponse = CareRequestResponse<ClientCareRequest> & {
  applicants: ApplicantResponse[]
}

type ProfessionalResponse = Omit<CareRequestResponse<ProfessionalCareRequest>, "application"> & {
  application: { message: string; appliedAt: string } | null
}

const CLIENT_PATH = "/v1/care-requests"
const PROFESSIONAL_PATH = "/v1/professional/care-requests"

function toCareRequest<T extends CareRequest>({
  serviceCategory,
  startDate,
  postedAt,
  ...request
}: CareRequestResponse<T>) {
  return {
    ...request,
    category: serviceCategory,
    service: getCategoryLabel(serviceCategory),
    startDate: parseLocalDateTime(startDate),
    postedAt: new Date(postedAt),
  }
}

const toClientRequest = (response: CareRequestResponse<ClientCareRequest>) =>
  toCareRequest(response) as ClientCareRequest

const toClientDetail = ({ applicants, ...response }: ClientDetailResponse) => ({
  ...toClientRequest(response),
  applicants: applicants.map(({ appliedAt, ...applicant }): CareRequestApplicant => ({
    ...applicant,
    appliedAt: new Date(appliedAt),
  })),
})

const toProfessionalRequest = ({ application, ...response }: ProfessionalResponse) =>
  ({
    ...toCareRequest(response as CareRequestResponse<ProfessionalCareRequest>),
    application: application && {
      message: application.message,
      appliedAt: new Date(application.appliedAt),
    },
  }) as ProfessionalCareRequest

export async function createCareRequest(values: CareRequestFormValues): Promise<ClientCareRequest> {
  const { data } = await apiClient.post<CareRequestResponse<ClientCareRequest>>(CLIENT_PATH, values)
  return toClientRequest(data)
}

export async function getCareRequests(): Promise<CareRequestPage<ClientCareRequest>> {
  const { data } =
    await apiClient.get<CareRequestPage<CareRequestResponse<ClientCareRequest>>>(CLIENT_PATH)
  return { ...data, items: data.items.map(toClientRequest) }
}

export async function getCareRequest(id: string): Promise<ClientCareRequestDetail> {
  const { data } = await apiClient.get<ClientDetailResponse>(`${CLIENT_PATH}/${id}`)
  return toClientDetail(data)
}

export async function markApplicantsViewed(id: string): Promise<void> {
  await apiClient.post(`${CLIENT_PATH}/${id}/applicants/viewed`)
}

export async function closeCareRequest(id: string): Promise<ClientCareRequestDetail> {
  const { data } = await apiClient.post<ClientDetailResponse>(`${CLIENT_PATH}/${id}/close`)
  return toClientDetail(data)
}

export async function getProfessionalCareRequests(
  view: ProfessionalCareRequestView,
  page: number
): Promise<ProfessionalCareRequestPage> {
  const { data } = await apiClient.get<
    Omit<ProfessionalCareRequestPage, "items"> & { items: ProfessionalResponse[] }
  >(PROFESSIONAL_PATH, { params: { view, page } })
  return { ...data, items: data.items.map(toProfessionalRequest) }
}

export async function applyToCareRequest(
  id: string,
  message: string
): Promise<ProfessionalCareRequest> {
  const { data } = await apiClient.put<ProfessionalResponse>(
    `${PROFESSIONAL_PATH}/${id}/application`,
    { message }
  )
  return toProfessionalRequest(data)
}

export async function withdrawCareRequestApplication(id: string): Promise<void> {
  await apiClient.delete(`${PROFESSIONAL_PATH}/${id}/application`)
}
