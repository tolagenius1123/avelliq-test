"use client"

import { usePathname, useSearchParams } from "next/navigation"
import { useState } from "react"

/**
 * Calls `onLink` with the id in the page's URL, on arrival and whenever a link changes it while the
 * page is open. Clear it once the item is closed, so the same link works again.
 */
export function useLinkedId(param: string, onLink: (id: string) => void) {
  const pathname = usePathname()
  const id = useSearchParams().get(param)
  const [handledId, setHandledId] = useState<string | null>(null)

  if (id !== handledId) {
    setHandledId(id)
    if (id) onLink(id)
  }

  return () => {
    if (id) window.history.replaceState(null, "", pathname)
  }
}
