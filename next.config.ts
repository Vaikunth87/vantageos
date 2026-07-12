import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // distDir left as default (.next) — the /private/tmp override was for dev
  // Turbopack only; production builds go straight to .next fine.
}

export default nextConfig
