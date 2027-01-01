import type { NextConfig } from 'next'
import { securityHeaders } from './tools/headers.mjs'

/** Set by tools/cloudflare.mjs, which writes the whole site out as files. */
const files = process.env.SITE_AS_FILES === '1'

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  reactStrictMode: true,
  allowedDevOrigins: process.env.CODEX_PREVIEW_HOST ? [process.env.CODEX_PREVIEW_HOST] : [],
  images: {
    qualities: [75, 85, 90],
    ...(files && { loader: 'custom' as const, loaderFile: './src/image-loader.ts' }),
  },
  // Files have no server to add headers, so there they go into _headers instead.
  ...(files
    ? { output: 'export' as const }
    : { headers: async () => [{ source: '/(.*)', headers: securityHeaders }] }),
}
export default config
