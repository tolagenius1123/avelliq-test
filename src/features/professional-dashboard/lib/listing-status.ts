import type { ProfessionalListing } from "../types"

/** Why clients can or cannot find the professional, in words for the professional. */
export function describeListingStatus({
  completion,
  applicationStatus,
}: Pick<ProfessionalListing, "completion" | "applicationStatus">) {
  if (completion.isListed) {
    return {
      title: "Your profile is live in Find Care",
      description: "Families can find and book you.",
    }
  }
  if (applicationStatus === "REJECTED") {
    return {
      title: "Application not approved",
      description: "Families can't find your profile. Contact support to find out what to do next.",
    }
  }
  if (completion.hasRequiredFields) {
    return {
      title: "Waiting for approval",
      description:
        "Our team is reviewing your application. Families can find you once it's approved.",
    }
  }
  return {
    title: "Not listed yet",
    description:
      applicationStatus === "APPROVED"
        ? "Fill in the required details so families can find you."
        : "Fill in the required details. Families can find you once our team approves your application.",
  }
}
