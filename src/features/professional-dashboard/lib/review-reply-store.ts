"use client"

import { useSyncExternalStore } from "react"

export interface ReviewReply {
  text: string
  postedAt: Date
}

type ReviewReplies = Readonly<Record<string, ReviewReply>>

const NO_REPLIES: ReviewReplies = {}

let replies = NO_REPLIES
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function update(next: ReviewReplies) {
  replies = next
  listeners.forEach((notify) => notify())
}

export const postReviewReply = (reviewId: string, text: string) =>
  update({ ...replies, [reviewId]: { text, postedAt: new Date() } })

export const deleteReviewReply = (reviewId: string) =>
  update(Object.fromEntries(Object.entries(replies).filter(([id]) => id !== reviewId)))

export const useReviewReply = (reviewId: string) =>
  useSyncExternalStore(
    subscribe,
    () => replies[reviewId],
    () => undefined
  )
