import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { CLIENT_LIST, findClient } from "@/features/professional-dashboard/data/clients"
import { ProfessionalConversationView } from "@/features/professional-dashboard/components/professional-conversation-view"

type ConversationPageProps = PageProps<"/professional/messages/[conversationId]">

export const dynamicParams = false

export const generateStaticParams = () => CLIENT_LIST.map(({ id }) => ({ conversationId: id }))

export async function generateMetadata({ params }: ConversationPageProps): Promise<Metadata> {
  const { conversationId } = await params
  const client = findClient(conversationId)

  return {
    title: client ? `Messages with ${client.name}` : "Messages",
    robots: { index: false, follow: false },
  }
}

export default async function ProfessionalConversationPage({ params }: ConversationPageProps) {
  const { conversationId } = await params
  if (!findClient(conversationId)) notFound()

  return <ProfessionalConversationView conversationId={conversationId} />
}
