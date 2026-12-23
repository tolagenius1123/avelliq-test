import type { CareCategorySlug } from "@/features/professionals/types"
import type { CareRequestFormValues } from "@/schemas/validation-schemas"

/** Closed requests were ended by the client; expired ones passed their start date while open. */
export type CareRequestState = "open" | "closed" | "expired"

export interface CareRequest extends Omit<CareRequestFormValues, "serviceType" | "startDate"> {
  id: string
  status: CareRequestState
  category: CareCategorySlug
  service: string
  startDate: Date
  postedAt: Date
}

export interface ClientCareRequest extends CareRequest {
  applicantCount: number
  newApplicantCount: number
}

export interface CareRequestApplicant {
  professional: {
    id: string
    name: string
    firstName: string
    role: string
    hourlyRate: number | null
    experienceYears: number | null
    area: string
    isVerified: boolean
    isBackgroundChecked: boolean
  }
  message: string
  appliedAt: Date
  isNew: boolean
}

export interface ClientCareRequestDetail extends ClientCareRequest {
  applicants: CareRequestApplicant[]
}

export interface ProfessionalCareRequest extends CareRequest {
  client: { id: string; firstName: string }
  application: { message: string; appliedAt: Date } | null
}

export interface CareRequestPage<Item> {
  items: Item[]
  total: number
  page: number
  pageCount: number
}

export interface ProfessionalCareRequestPage extends CareRequestPage<ProfessionalCareRequest> {
  /** False until the professional's listing is complete. */
  canApply: boolean
  /** Applications left this month on the Free plan; null when unlimited. */
  applicationsLeft: number | null
}

export type ProfessionalCareRequestView = "open" | "applied"
