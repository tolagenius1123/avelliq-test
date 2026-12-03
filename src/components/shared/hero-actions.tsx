import { Magnetic } from "@/components/motion/magnetic"
import { FindCareButton } from "@/components/shared/find-care-button"
import { JoinProfessionalButton } from "@/components/shared/join-professional-button"

export function HeroActions() {
  return (
    <div data-hero-fade className="flex flex-wrap items-center gap-3">
      <Magnetic>
        <FindCareButton size="pill" withArrow>
          Find Care Near You
        </FindCareButton>
      </Magnetic>
      <Magnetic>
        <JoinProfessionalButton />
      </Magnetic>
    </div>
  )
}
