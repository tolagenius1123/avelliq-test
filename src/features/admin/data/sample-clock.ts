/** The moment the sample admin data was captured. Date filters count back from here until the API supplies live data. */
export const SAMPLE_NOW = new Date("2026-11-19T10:42:08-06:00")

/** Reads "2026-11-19 10:31" as Central Standard Time. */
export const centralTime = (value: string) => new Date(`${value.replace(" ", "T")}:00-06:00`)
