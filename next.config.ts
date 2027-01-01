import type { NextConfig } from 'next'
import { securityHeaders } from './tools/headers.mjs'

/** Set by tools/cloudflare.mjs, which writes the whole site out as files. */
const files = process.env.SITE_AS_FILES === '1'

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  reactStrictMode: true,
  allowedDevOrigins: process.env.CODEX_PREVIEW_HOST ? [process.env.CODEX_PREVIEW_HOST] : [],
  // The styles travel inside the page. As files of their own, one that got stuck on mobile data
  // left the whole screen empty.
  experimental: { inlineCss: true },
  images: {
    qualities: [75, 85, 90],
    ...(files && { loader: 'custom' as const, loaderFile: './src/image-loader.ts' }),
  },
  // Files have no server to add headers, so there they go into _headers instead.
  ...(files
    ? { output: 'export' as const }
    : {
        headers: async () => [{ source: '/(.*)', headers: securityHeaders }],
        // Old links and bookmarks carry on to the same page at the site's own address.
        redirects: async () => [
          {
            source: '/:path*',
            has: [{ type: 'host' as const, value: 'jamal-yaqoob\\.vercel\\.app' }],
            destination: 'https://iamjamal.com/:path*',
            permanent: true,
          },
        ],
      }),
}
export default config
