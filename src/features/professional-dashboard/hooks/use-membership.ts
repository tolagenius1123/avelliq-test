"use client"

import { useMemo } from "react"

import { useNow } from "@/hooks/use-now"

import { createMockMembership } from "../data/mock-membership"

export function useMembership() {
  const now = useNow()
  return useMemo(() => (now ? createMockMembership(now) : null), [now])
}
