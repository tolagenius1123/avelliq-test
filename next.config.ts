import type { NextConfig } from "next"

// Browsers drop the API's SameSite=Lax session cookies when it lives on another site (vercel.app and
// onrender.com are separate sites), so deployed builds serve the API from this origin instead.
const apiProxyTarget = process.env.API_PROXY_TARGET?.replace(/\/+$/, "")

const nextConfig: NextConfig = {
  async rewrites() {
    if (!apiProxyTarget) return []
    return [{ source: "/v1/:path*", destination: `${apiProxyTarget}/v1/:path*` }]
  },
}

export default nextConfig
