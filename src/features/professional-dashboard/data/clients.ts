import { getProfessional } from "@/features/professionals/data/professionals"

import type { CareClient } from "../types"

const portraitOf = (professionalId: string) => getProfessional(professionalId).photo

export const CLIENTS = {
  emilyChen: {
    id: "emily-chen",
    name: "Emily Chen",
    photo: portraitOf("emily-chen"),
    rating: 4.7,
    reviewCount: 24,
    isVerified: true,
  },
  eneomaAdebayo: {
    id: "eneoma-adebayo",
    name: "Dr. Eneoma Adebayo",
    photo: portraitOf("eneoma-adebayo"),
    rating: 4.9,
    reviewCount: 31,
    isVerified: true,
  },
  graceOkafor: {
    id: "grace-okafor",
    name: "Grace Okafor",
    photo: portraitOf("grace-okafor"),
    rating: 4.6,
    reviewCount: 12,
  },
  maryWilliams: { id: "mary-williams", name: "Mary Williams" },
  jamesCarter: { id: "james-carter", name: "James Carter" },
} satisfies Record<string, CareClient>

export const CLIENT_LIST: CareClient[] = Object.values(CLIENTS)

export const findClient = (clientId: string) => CLIENT_LIST.find(({ id }) => id === clientId)
