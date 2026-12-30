import { Footer } from '@/components/Footer'
import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/dm-sans/wght.css'
import '@fontsource/caveat/latin-700.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './globals.css'
import { Header } from '@/components/Header'
import { profile } from '@/data/profile'
import { siteUrl } from '@/data/site'

const title = profile.name + ' — ' + profile.role
const description =
  'Explore Jamal Yaqoob’s work in business software, financial tools, computer vision and interactive 3D. Independent developer in Karachi, Pakistan.'
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: '%s — Jamal Yaqoob' },
  description,
  authors: [{ name: profile.name }],
  openGraph: { type: 'website', title, description, siteName: profile.name },
  twitter: { card: 'summary_large_image' },
}
export const viewport: Viewport = {
  themeColor: '#fbfaf6',
}

// Apply the preference before first paint, including when storage is unavailable.
const theme = `(() => {
  let saved
  try { saved = localStorage.getItem('theme') } catch {}
  const dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
      </head>
      <body id="home">
        {/* WebKit can skip ordinary links in its default keyboard navigation mode. */}
        <a className="skip btn" href="#main" tabIndex={0}>
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
