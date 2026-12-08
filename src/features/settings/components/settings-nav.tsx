import { ChevronRight } from "lucide-react"
import Link from "next/link"

import { cn } from "@/lib/utils"

import { getSettingsSections, settingsSectionHref } from "../data/sections"
import type { SettingsAudience, SettingsSectionId } from "../types"

interface SettingsNavProps {
  audience: SettingsAudience
  active: SettingsSectionId
}

export function SettingsNav({ audience, active }: SettingsNavProps) {
  return (
    <nav
      aria-label="Settings"
      className="no-scrollbar -mx-4 overflow-x-auto px-4 md:-mx-6 md:px-6 @4xl/page:mx-0 @4xl/page:overflow-visible @4xl/page:px-0"
    >
      <ul className="flex gap-2 @4xl/page:flex-col @4xl/page:gap-3.5 @4xl/page:rounded-[12px] @4xl/page:bg-white @4xl/page:p-3">
        {getSettingsSections(audience).map(({ id, title, icon: Icon }) => {
          const isActive = id === active

          return (
            <li key={id} className="shrink-0">
              <Link
                href={settingsSectionHref(audience, id)}
                replace
                scroll={false}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2 rounded-full border-[0.5px] border-stroke bg-white py-2 pr-4 pl-2 text-sm font-medium whitespace-nowrap text-ink transition-colors hover:bg-background",
                  "@4xl/page:justify-between @4xl/page:rounded-[8px] @4xl/page:border-0 @4xl/page:px-3 @4xl/page:py-3.5 @4xl/page:text-base",
                  isActive && "border-primary bg-background"
                )}
              >
                <span className="flex items-center gap-1.75">
                  <span
                    className={cn(
                      "flex size-7.5 items-center justify-center rounded-[6px]",
                      isActive && "bg-[#f2f3f0]"
                    )}
                  >
                    <Icon aria-hidden="true" strokeWidth={1.5} className="size-5 text-primary" />
                  </span>
                  {title}
                </span>
                <ChevronRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="hidden size-5 text-ink-strong @4xl/page:block"
                />
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
