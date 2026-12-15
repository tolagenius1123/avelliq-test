import type { AdminPayment, PaymentStatus } from "../types"

export function summarizePayments(payments: AdminPayment[]) {
  const withStatus = (status: PaymentStatus) =>
    payments.filter((payment) => payment.status === status)
  const totalFor = (status: PaymentStatus) =>
    withStatus(status).reduce((total, { amount }) => total + amount, 0)

  return {
    collected: totalFor("paid"),
    pending: totalFor("pending"),
    refunded: totalFor("refunded"),
    failedCount: withStatus("failed").length,
  }
}
