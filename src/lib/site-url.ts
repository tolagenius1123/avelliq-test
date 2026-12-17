import "server-only"

export function getSiteUrl(): string {
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
  return productionHost ? `https://${productionHost}` : "http://localhost:3000"
}
