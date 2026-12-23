import { CircleCheck } from "lucide-react"

import { CheckListItem } from "@/components/shared/check-list-item"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatCurrency } from "@/lib/currency"
import { cn } from "@/lib/utils"

import type { MembershipPlan } from "../types"

interface MembershipPlanCardProps {
  plan: MembershipPlan
  isCurrent: boolean
  isOpening: boolean
  disabled: boolean
  onChoose: () => void
}

export function MembershipPlanCard({
  plan,
  isCurrent,
  isOpening,
  disabled,
  onChoose,
}: MembershipPlanCardProps) {
  const { id, name, tagline, monthlyPrice, features, isRecommended } = plan
  const headingId = `plan-${id}-title`

  return (
    <article
      aria-labelledby={headingId}
      className={cn(
        "relative flex h-full flex-col gap-6 rounded-[12px] border-[0.5px] border-stroke bg-white p-5 shadow-[0px_2px_8px_rgba(0,0,0,0.06)]",
        isRecommended && "border-[1.5px] border-primary"
      )}
    >
      {isRecommended && (
        <Badge className="absolute -top-3 left-1/2 h-6 -translate-x-1/2 px-3 text-xs font-normal">
          Recommended
        </Badge>
      )}
      <header className="flex flex-col items-center gap-3 text-center">
        <h2 id={headingId} className="font-heading text-2xl leading-[1.2] text-ink-strong">
          {name}
        </h2>
        <p className="text-sm text-muted-foreground">{tagline}</p>
        <p className="flex flex-col items-center gap-1">
          <span className="font-heading text-3xl leading-[1.2] text-primary">
            {formatCurrency(monthlyPrice)}
          </span>
          <span className="text-xs text-muted-foreground">per month</span>
        </p>
      </header>

      <ul aria-label={`${name} features`} className="flex flex-1 flex-col gap-3">
        {features.map((feature) => (
          <CheckListItem key={feature} iconClassName="text-success">
            {feature}
          </CheckListItem>
        ))}
      </ul>

      {isCurrent ? (
        <p className="flex h-10 items-center justify-center gap-2 rounded-[8px] border-[0.5px] border-gold/40 bg-gold/10 text-sm text-gold">
          <CircleCheck aria-hidden="true" strokeWidth={1.5} className="size-4" />
          Current plan
        </p>
      ) : (
        <Button
          variant={isRecommended ? "default" : "outline-primary"}
          onClick={onChoose}
          disabled={disabled}
          aria-busy={isOpening}
          aria-label={`Choose the ${name}`}
          className="h-10 rounded-[8px] font-normal"
        >
          {isOpening ? "Opening..." : "Choose plan"}
        </Button>
      )}
    </article>
  )
}
