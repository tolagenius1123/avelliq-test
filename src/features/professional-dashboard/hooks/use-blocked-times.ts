"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { useNow } from "@/hooks/use-now"
import { getApiErrorMessage } from "@/lib/api/api-client"
import { addDays, formatMonthDayYear, startOfDay, toIsoDate } from "@/lib/date"

import { createBlockedTime, deleteBlockedTime, getMyBlockedTimes } from "../api"
import type { BlockedTime } from "../types"

/** Mirrors the server's limit. */
export const MAX_BLOCK_DAYS_AHEAD = 180
const HISTORY_DAYS = 180
const DAYS_AHEAD = MAX_BLOCK_DAYS_AHEAD + 2

const blockedTimeKeys = {
  all: ["professional", "blocked-times"] as const,
  range: (from: Date) => ["professional", "blocked-times", toIsoDate(from)] as const,
}

const describeBlockedTime = ({ start, isFullDay }: BlockedTime) =>
  isFullDay ? formatMonthDayYear(start) : `Time on ${formatMonthDayYear(start)}`

export function useBlockedTimes() {
  const now = useNow()
  const today = now && startOfDay(now)

  return useQuery({
    queryKey: blockedTimeKeys.range(today ?? new Date(0)),
    queryFn: () => getMyBlockedTimes(addDays(today!, -HISTORY_DAYS), addDays(today!, DAYS_AHEAD)),
    enabled: Boolean(today),
  })
}

export function useCreateBlockedTime() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createBlockedTime,
    onSuccess: async (blockedTime) => {
      await queryClient.invalidateQueries({ queryKey: blockedTimeKeys.all })
      toast.success(`${describeBlockedTime(blockedTime)} is blocked.`)
    },
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "We couldn't block this time. Please try again.")),
  })
}

export function useDeleteBlockedTime() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id }: BlockedTime) => deleteBlockedTime(id),
    onSuccess: async (_, blockedTime) => {
      await queryClient.invalidateQueries({ queryKey: blockedTimeKeys.all })
      toast.success(`${describeBlockedTime(blockedTime)} is no longer blocked.`)
    },
    onError: (error) => {
      void queryClient.invalidateQueries({ queryKey: blockedTimeKeys.all })
      toast.error(getApiErrorMessage(error, "We couldn't unblock this time. Please try again."))
    },
  })
}
