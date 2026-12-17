"use client"

import { useRef } from "react"

import { useScrollLock } from "@/hooks/use-scroll-lock"
import { gsap, useGSAP } from "@/lib/gsap"
import { markIntroComplete, MOTION_OK } from "@/lib/motion"

const SESSION_KEY = "avelliq:intro-played"
const INTRO_VIDEO_SRC = "/videos/logo-intro.mp4"
const MAX_INTRO_SECONDS = 7

function hasPlayedThisSession() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "true"
  } catch {
    return false
  }
}

function rememberPlayed() {
  try {
    sessionStorage.setItem(SESSION_KEY, "true")
  } catch {}
}

export function IntroOverlay() {
  const ref = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const setScrollLocked = useScrollLock()

  useGSAP(
    () => {
      const overlay = ref.current
      const video = videoRef.current
      if (!overlay || !video) return

      const finish = () => {
        gsap.set(overlay, { display: "none" })
        setScrollLocked(false)
        markIntroComplete()
      }

      const media = gsap.matchMedia()
      media.add({ motion: MOTION_OK, reduced: "(prefers-reduced-motion: reduce)" }, (context) => {
        const hasFallbackHiddenOverlay = getComputedStyle(overlay).visibility === "hidden"
        if (context.conditions?.reduced || hasPlayedThisSession() || hasFallbackHiddenOverlay) {
          finish()
          return
        }

        const exit = gsap
          .timeline({ paused: true, onStart: rememberPlayed, onComplete: finish })
          .to(overlay, {
            yPercent: -100,
            duration: 1.1,
            ease: "expo.inOut",
            onStart: markIntroComplete,
          })
        const leave = () => {
          video.pause()
          exit.play()
        }
        const listeners = new AbortController()
        const { signal } = listeners

        setScrollLocked(true)
        gsap.set(overlay, { animation: "none" })
        gsap.delayedCall(MAX_INTRO_SECONDS, leave)
        video.addEventListener("ended", leave, { signal })
        video.addEventListener("error", leave, { signal })
        overlay.addEventListener("click", leave, { signal })
        window.addEventListener("keydown", leave, { signal })

        video.currentTime = 0
        // Autoplay can be refused (for example iOS Low Power Mode), so go straight to the page.
        video.play().catch(() => {
          if (!signal.aborted) leave()
        })

        return () => {
          listeners.abort()
          video.pause()
        }
      })
    },
    { scope: ref, dependencies: [setScrollLocked] }
  )

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 z-100 flex animate-[intro-fallback_0.4s_ease_3s_forwards] items-center justify-center bg-background motion-reduce:hidden"
    >
      {/* Browsers color-manage video differently from CSS, so its backdrop is clipped to white and multiplied away. */}
      <video
        ref={videoRef}
        src={INTRO_VIDEO_SRC}
        width={1240}
        height={240}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        tabIndex={-1}
        className="pointer-events-none h-auto w-full max-w-155 mix-blend-multiply brightness-115 lg:max-w-200"
      />
    </div>
  )
}
