import Image from "next/image"

import ctaProfessionalWoman from "@/assets/images/cta-professional-woman.png"
import { Magnetic } from "@/components/motion/magnetic"
import { Reveal } from "@/components/motion/reveal"
import { FindCareButton } from "@/components/shared/find-care-button"
import { JoinProfessionalButton } from "@/components/shared/join-professional-button"
import { Section } from "@/components/shared/section"
import { SectionTitle } from "@/components/shared/section-title"

export function CtaBanner() {
  return (
    <Section className="py-15">
      <div className="relative flex flex-col overflow-hidden rounded-[16px] bg-sage lg:h-98.5 lg:flex-row lg:items-center">
        <div className="flex flex-col gap-7 px-6 pt-12 lg:w-140 lg:px-0 lg:pt-0 lg:pl-20 xl:w-163">
          <div className="flex flex-col gap-3.5">
            <SectionTitle>Discover Support That Feels Right</SectionTitle>
            <p className="max-w-123 text-base leading-[1.4] text-muted-foreground">
              Whether your family needs extra support or personal support for daily lifestyle, or
              help with your pets, Avelliq makes it easier to find professionals who fit your needs.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <FindCareButton size="pill-sm" withArrow className="font-inter">
                Find Support Near You
              </FindCareButton>
            </Magnetic>
            <Magnetic>
              <JoinProfessionalButton variant="white" size="pill-sm" className="font-inter" />
            </Magnetic>
          </div>
        </div>

        <Reveal
          y={120}
          delay={0.2}
          className="relative mx-auto mt-8 h-80 w-61 lg:absolute lg:right-4 lg:bottom-0 lg:mt-0 lg:h-96 lg:w-74.25 xl:right-23.5"
        >
          <Image
            src={ctaProfessionalWoman}
            alt="A confident woman in a black blazer with her arms crossed"
            fill
            sizes="(min-width: 1024px) 297px, 244px"
            className="object-cover object-top"
          />
        </Reveal>
      </div>
    </Section>
  )
}
