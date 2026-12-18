import Link from "next/link"

import { FormikCheckboxField } from "@/components/form/formik/formik-checkbox-field"
import { PRIVACY_HREF } from "@/features/auth/data/content"

const LABEL_CLASS = "text-sm leading-5 text-ink-body"

export function AcknowledgmentFields() {
  return (
    <div className="flex flex-col gap-4">
      <FormikCheckboxField
        name="informationConfirmed"
        label={
          <span className={LABEL_CLASS}>I confirm that the information provided is accurate.</span>
        }
      />
      <FormikCheckboxField
        name="privacyAcknowledged"
        label={
          <span className={LABEL_CLASS}>
            I acknowledge the Avelliq{" "}
            <Link
              href={PRIVACY_HREF}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>{" "}
            and understand that registration is subject to eligibility and screening requirements.
          </span>
        }
      />
    </div>
  )
}
