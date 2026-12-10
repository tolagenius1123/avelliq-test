import { SubmitButton } from "@/components/form/submit-button"
import { Button } from "@/components/ui/button"

interface SignUpStepActionsProps {
  isSubmitting: boolean
  submitLabel: string
  loadingLabel: string
  onBack: () => void
}

export function SignUpStepActions({
  isSubmitting,
  submitLabel,
  loadingLabel,
  onBack,
}: SignUpStepActionsProps) {
  return (
    <div className="flex flex-col-reverse gap-3 @md:flex-row @md:gap-4">
      <Button
        variant="outline-primary"
        size="pill-lg"
        disabled={isSubmitting}
        onClick={onBack}
        className="border @md:w-28"
      >
        Back
      </Button>
      <SubmitButton
        size="pill-lg"
        isLoading={isSubmitting}
        loadingLabel={loadingLabel}
        className="@md:flex-1"
      >
        {submitLabel}
      </SubmitButton>
    </div>
  )
}
