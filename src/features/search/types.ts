import type { LucideIcon } from "lucide-react"

import type { CareCategorySlug } from "@/features/professionals/types"

export interface SearchResults {
  professionals: { id: string; name: string; role: string; serviceCategory: CareCategorySlug }[]
  bookings: {
    id: string
    personName: string
    serviceCategory: CareCategorySlug
    startsAt: string
    isCancelled: boolean
  }[]
  careRequests: {
    id: string
    serviceCategory: CareCategorySlug
    location: string
    startDate: string
  }[]
}

export interface SearchResultItem {
  key: string
  title: string
  description: string
  href: string
}

export interface SearchResultGroup {
  label: string
  icon: LucideIcon
  items: SearchResultItem[]
}
