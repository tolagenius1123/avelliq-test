"use client"

import { useState } from "react"

export function useRowSelection(pageIds: string[]) {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set())

  const selectedOnPage = pageIds.filter((id) => selected.has(id)).length
  const allOnPageSelected = pageIds.length > 0 && selectedOnPage === pageIds.length

  const toggle = (ids: string[], checked: boolean) =>
    setSelected((current) => {
      const next = new Set(current)
      ids.forEach((id) => (checked ? next.add(id) : next.delete(id)))
      return next
    })

  return {
    isSelected: (id: string) => selected.has(id),
    allOnPageSelected,
    someOnPageSelected: selectedOnPage > 0 && !allOnPageSelected,
    toggle,
    togglePage: (checked: boolean) => toggle(pageIds, checked),
  }
}
