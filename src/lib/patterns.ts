export const PHONE_PATTERN = /^\+?[\d\s().-]{7,20}$/
export const ZIP_CODE_PATTERN = /^\d{5}(-\d{4})?$/
export const CARD_SECURITY_CODE_PATTERN = /^\d{3,4}$/
export const SSN_LAST_FOUR_PATTERN = /^\d{4}$/
export const VERIFICATION_CODE_LENGTH = 6
export const VERIFICATION_CODE_PATTERN = new RegExp(`^\\d{${VERIFICATION_CODE_LENGTH}}$`)
