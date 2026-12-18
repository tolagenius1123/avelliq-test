import { ROUTES } from "@/config/site"
import type { ProfessionalCareRequest } from "@/features/care-request/types"
import { DashboardCard } from "@/features/dashboard/components/dashboard-card"
import { cn } from "@/lib/utils"

import { CardHeading, ViewAllLink } from "./card-heading"
import { CareRequestItem } from "./care-request-item"

interface CareRequestsCardProps {
  requests: ProfessionalCareRequest[]
  className?: string
}

export function CareRequestsCard({ requests, className }: CareRequestsCardProps) {
  const latest = requests.at(0)

  return (
    <DashboardCard className={cn("gap-4 rounded-[16px]", className)}>
      <CardHeading
        title="Care Requests"
        action={<ViewAllLink href={ROUTES.professionalCareRequests} subject="Care requests" />}
      />
      <div className="px-(--card-spacing)">
        {latest ? (
          <CareRequestItem request={latest} />
        ) : (
          <p className="text-sm text-muted-foreground">No new care requests right now.</p>
        )}
      </div>
    </DashboardCard>
  )
}
