const zoneName = (style: "longGeneric" | "shortGeneric", date: Date) =>
  new Intl.DateTimeFormat("en-US", { timeZoneName: style })
    .formatToParts(date)
    .find(({ type }) => type === "timeZoneName")?.value ?? ""

/** Booking times are shown in the viewer's zone, so they are labelled with it. Client-only. */
export function getLocalTimeZone(date = new Date()) {
  return {
    id: Intl.DateTimeFormat().resolvedOptions().timeZone,
    label: zoneName("longGeneric", date),
    abbreviation: zoneName("shortGeneric", date),
  }
}
