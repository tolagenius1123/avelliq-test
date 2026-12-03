"use client"

import { Archive, ArchiveRestore, ChevronLeft, Info } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"
import { toast } from "sonner"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ProfessionalPortrait } from "@/features/professionals/components/professional-portrait"
import { cn } from "@/lib/utils"

import type { MessageStore } from "../lib/message-store"
import type { Conversation, ConversationContact } from "../types"

interface ConversationHeaderProps {
  conversation: Conversation<ConversationContact>
  subtitle: string
  backHref: string
  store: MessageStore
  /** Menu items shown above the archive action. */
  menuItems: ReactNode
}

export function ConversationHeader({
  conversation,
  subtitle,
  backHref,
  store,
  menuItems,
}: ConversationHeaderProps) {
  const { id, contact, messages, isArchived } = conversation

  const handleArchive = () => {
    store.toggleArchived(id)
    toast.success(isArchived ? "Conversation moved to inbox." : "Conversation archived.")
  }

  return (
    <header className="flex items-center gap-3 p-4 @3xl/page:p-5">
      <Link
        href={backHref}
        aria-label="Back to inbox"
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon-lg" }),
          "-ml-2 @3xl/page:hidden"
        )}
      >
        <ChevronLeft aria-hidden="true" strokeWidth={1.5} className="size-6" />
      </Link>
      <ProfessionalPortrait
        professional={contact}
        sizes="44px"
        className="size-11 shrink-0 rounded-full text-base"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <h2 className="truncate font-heading text-xl leading-[1.2] font-medium text-ink-strong">
          {contact.name}
        </h2>
        <p className="text-sm leading-[1.3] text-muted-foreground">{subtitle}</p>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-lg"
              aria-label="Conversation options"
              className="-mr-2 shrink-0 text-ink-strong"
            />
          }
        >
          <Info aria-hidden="true" strokeWidth={1.5} className="size-6" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          {menuItems}
          {messages.length > 0 && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleArchive}>
                {isArchived ? (
                  <ArchiveRestore aria-hidden="true" />
                ) : (
                  <Archive aria-hidden="true" />
                )}
                {isArchived ? "Move to inbox" : "Archive conversation"}
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}
