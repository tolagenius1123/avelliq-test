import type { Metadata } from "next"

import { ProfessionalConversationView } from "@/features/professional-dashboard/components/professional-conversation-view"

export const metadata: Metadata = {
  title: "Messages",
  description: "Talk to your clients on Avelliq.",
  robots: { index: false, follow: false },
}

export default function ProfessionalConversationPage() {
  return <ProfessionalConversationView />
}
