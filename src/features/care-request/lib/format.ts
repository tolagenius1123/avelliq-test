import {
  HOURS_PER_SESSION_OPTIONS,
  NUMBER_OF_CHILDREN_OPTIONS,
  TIME_OF_DAY_OPTIONS,
} from "../data/options"
import type { CareRequest } from "../types"

const labelFor = (options: readonly { value: string; label: string }[], value: string) =>
  options.find((option) => option.value === value)?.label ?? value

/** The answers that describe the care, as short phrases for lists and details. */
export function describeCareRequest({
  hoursPerSession,
  numberOfChildren,
  childrenAges,
  timeOfDay,
}: Pick<CareRequest, "hoursPerSession" | "numberOfChildren" | "childrenAges" | "timeOfDay">) {
  const children = labelFor(NUMBER_OF_CHILDREN_OPTIONS, numberOfChildren)

  return {
    hours: `${labelFor(HOURS_PER_SESSION_OPTIONS, hoursPerSession)} per session`,
    children: childrenAges ? `${children} (${childrenAges})` : children,
    timeOfDay: timeOfDay.map((value) => labelFor(TIME_OF_DAY_OPTIONS, value)).join(", "),
  }
}
