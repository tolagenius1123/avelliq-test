import childcareImage from "@/assets/images/services/childcare-detail.png"
import conciergeImage from "@/assets/images/services/concierge-detail.jpg"
import houseSittingImage from "@/assets/images/services/house-sitting-detail.jpg"
import housekeepingImage from "@/assets/images/services/housekeeping-detail.jpg"
import petCareImage from "@/assets/images/services/pet-care-detail.jpg"
import seniorCareImage from "@/assets/images/services/senior-care-detail.jpg"

import type { AdminService, ServiceMetrics } from "../types"
import { centralTime } from "./sample-clock"

export const MOCK_SERVICES: AdminService[] = [
  {
    id: "housekeeping",
    name: "Housekeeping Services",
    services: "Deep cleaning, laundry, organizing",
    image: housekeepingImage,
    status: "active",
    addedAt: centralTime("2026-11-19 09:00"),
    bookings: 3_240,
  },
  {
    id: "concierge",
    name: "Concierge Service",
    services: "Errands, scheduling, travel",
    image: conciergeImage,
    status: "active",
    addedAt: centralTime("2026-11-18 09:00"),
    bookings: 1_120,
  },
  {
    id: "pet-care",
    name: "Pet Care Service",
    services: "Dog walking, pet sitting",
    image: petCareImage,
    status: "active",
    addedAt: centralTime("2026-11-17 09:00"),
    bookings: 1_400,
  },
  {
    id: "house-sitters",
    name: "House Sitting Service",
    services: "Overnight stays, home check-ins",
    image: houseSittingImage,
    status: "active",
    addedAt: centralTime("2026-11-16 09:00"),
    bookings: 2_150,
  },
  {
    id: "childcare",
    name: "Child Care Service",
    services: "Babysitting, after-school care",
    image: childcareImage,
    status: "inactive",
    addedAt: centralTime("2026-11-15 09:00"),
    bookings: 2_820,
  },
  {
    id: "senior-care",
    name: "Senior Care Services",
    services: "Companionship, daily support",
    image: seniorCareImage,
    status: "active",
    addedAt: centralTime("2026-11-14 09:00"),
    bookings: 1_850,
  },
]

export const SERVICE_METRICS: ServiceMetrics = {
  total: 24,
  active: 20,
  inactive: 4,
  categories: MOCK_SERVICES.length,
}
