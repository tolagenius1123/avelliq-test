import { Button } from "@/components/ui/button"

interface ResendCodePromptProps {
  secondsLeft: number
  isResending: boolean
  disabled: boolean
  onResend: () => void
}

export function ResendCodePrompt({
  secondsLeft,
  isResending,
  disabled,
  onResend,
}: ResendCodePromptProps) {
  const isCoolingDown = secondsLeft > 0

  return (
    <p className="text-sm leading-5 text-muted-foreground" aria-live="polite">
      Didn&apos;t get the code?{" "}
      {isCoolingDown ? (
        <span>Resend in {secondsLeft}s</span>
      ) : (
        <Button
          variant="link"
          disabled={disabled || isResending}
          onClick={onResend}
          className="h-auto border-0 p-0 text-sm font-semibold"
        >
          {isResending ? "Sending..." : "Resend code"}
        </Button>
      )}
    </p>
  )
}
