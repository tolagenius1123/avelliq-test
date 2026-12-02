import { getProfessional } from "@/features/professionals/data/professionals"

import type { CareClient } from "../types"

const portraitOf = (professionalId: string) => getProfessional(professionalId).photo

export const CLIENTS = {
  emilyChen: {
    id: "emily-chen",
    name: "Emily Chen",
    photo: portraitOf("emily-chen"),
  },
  eneomaAdebayo: {
    id: "eneoma-adebayo",
    name: "Dr. Eneoma Adebayo",
    photo: portraitOf("eneoma-adebayo"),
  },
  graceOkafor: {
    id: "grace-okafor",
    name: "Grace Okafor",
    photo: portraitOf("grace-okafor"),
  },
  maryWilliams: { id: "mary-williams", name: "Mary Williams" },
  jamesCarter: { id: "james-carter", name: "James Carter" },
} satisfies Record<string, CareClient>
