import { UserRoundCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { notifyComingSoon } from "@/lib/coming-soon"

import { PROFESSIONAL_PROFILE } from "../data/mock-dashboard"

export function ProfileCompletionCard() {
  const { completion, nextProfileStep } = PROFESSIONAL_PROFILE

  return (
    <section
      aria-labelledby="profile-completion-title"
      className="flex flex-col gap-4 rounded-[16px] bg-leaf-soft p-5"
    >
      <h2
        id="profile-completion-title"
        className="flex items-center gap-3 text-base font-medium text-ink-strong"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <UserRoundCheck aria-hidden="true" strokeWidth={1.5} className="size-5" />
        </span>
        Complete Your Profile
      </h2>
      <Progress
        value={completion}
        className="flex-nowrap items-center gap-3 [&_[data-slot=progress-track]]:h-2 [&_[data-slot=progress-track]]:bg-white"
      >
        <ProgressLabel className="sr-only">Profile completion</ProgressLabel>
        <ProgressValue className="order-first ml-0 text-base font-semibold text-ink-strong" />
      </Progress>
      <p className="text-sm text-ink-body">{nextProfileStep}</p>
      <Button size="pill-sm" className="font-normal" onClick={notifyComingSoon}>
        Update Profile
      </Button>
    </section>
  )
}
