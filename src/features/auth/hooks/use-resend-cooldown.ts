"use client"

import { useCallback, useEffect, useState } from "react"

export function useResendCooldown(seconds: number) {
  const [secondsLeft, setSecondsLeft] = useState(0)

  useEffect(() => {
    if (secondsLeft === 0) return
    const timer = setTimeout(() => setSecondsLeft((current) => current - 1), 1000)
    return () => clearTimeout(timer)
  }, [secondsLeft])

  const startCooldown = useCallback(() => setSecondsLeft(seconds), [seconds])

  return { secondsLeft, startCooldown }
}
