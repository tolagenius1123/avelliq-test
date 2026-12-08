import type { LucideIcon } from "lucide-react"

import type { Faq } from "@/features/faq/types"

export type HelpAudience = "client" | "professional"

export interface SupportChannel {
  icon: LucideIcon
  title: string
  description: string
  detail: string
  /** Channels without a link are not live yet. */
  href?: string
}

export interface HelpResource {
  icon: LucideIcon
  title: string
  description: string
  actionLabel: string
  href?: string
}

export interface HelpContent {
  faqs: Faq[]
  resources: HelpResource[]
}
