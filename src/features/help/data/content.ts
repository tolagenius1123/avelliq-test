import {
  BookOpenText,
  Mail,
  MessageSquareMore,
  Phone,
  PlayCircle,
  ShieldCheck,
  UsersRound,
} from "lucide-react"

import { ROUTES, siteConfig } from "@/config/site"
import { FAQ_CATEGORIES } from "@/features/faq/data/faqs"

import type { HelpAudience, HelpContent, HelpResource, SupportChannel } from "../types"

const MAX_FAQS = 5

const faqsIn = (categoryId: string) =>
  FAQ_CATEGORIES.find(({ id }) => id === categoryId)?.faqs ?? []

const SAFETY_FAQ = faqsIn("trust-safety").filter(({ question }) =>
  question.toLowerCase().includes("safety concern")
)

export const SUPPORT_CHANNELS: SupportChannel[] = [
  {
    icon: MessageSquareMore,
    title: "Live chat",
    description: "Chat with our support team.",
    detail: "Coming soon",
  },
  {
    icon: Mail,
    title: "Email us",
    description: "Send us a message and we'll get back to you within 24 hours.",
    detail: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
  },
  {
    icon: Phone,
    title: "Call us",
    description: siteConfig.contact.phone,
    detail: siteConfig.contact.hours,
    href: siteConfig.contact.phoneHref,
  },
]

const SHARED_RESOURCES: HelpResource[] = [
  {
    icon: BookOpenText,
    title: "User guide",
    description: "Step-by-step guide to using Avelliq.",
    actionLabel: "View guide",
  },
  {
    icon: PlayCircle,
    title: "Video tutorials",
    description: "Watch short videos for quick tips.",
    actionLabel: "Watch videos",
  },
]

export const HELP_CONTENT: Record<HelpAudience, HelpContent> = {
  client: {
    faqs: [...faqsIn("hiring-payments"), ...SAFETY_FAQ].slice(-MAX_FAQS),
    resources: [
      ...SHARED_RESOURCES,
      {
        icon: ShieldCheck,
        title: "Trust & safety",
        description: "How we screen professionals and keep you informed.",
        actionLabel: "Learn more",
        href: ROUTES.trustSafety,
      },
    ],
  },
  professional: {
    faqs: [...faqsIn("for-professionals"), ...SAFETY_FAQ].slice(-MAX_FAQS),
    resources: [
      ...SHARED_RESOURCES,
      {
        icon: UsersRound,
        title: "Community forum",
        description: "Connect with other professionals.",
        actionLabel: "Join community",
      },
    ],
  },
}
