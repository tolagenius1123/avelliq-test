import { Download } from "lucide-react"

import { Button } from "@/components/ui/button"
import { notifyComingSoon } from "@/lib/coming-soon"

export function ExportButton({ noun }: { noun: string }) {
  return (
    <Button
      variant="outline-primary"
      size="pill-sm"
      onClick={notifyComingSoon}
      className="h-10 w-full px-6 @2xl/page:w-auto"
    >
      <Download aria-hidden="true" />
      Export {noun}
    </Button>
  )
}
