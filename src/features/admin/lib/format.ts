const countFormat = new Intl.NumberFormat("en-US")
const compactFormat = new Intl.NumberFormat("en-US", { notation: "compact" })

export const formatCount = (value: number) => countFormat.format(value)
export const formatCompactCount = (value: number) => compactFormat.format(value)
