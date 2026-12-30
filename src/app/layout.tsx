import { Footer } from '@/components/Footer'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import '@fontsource-variable/dm-sans/wght.css'
import '@fontsource/caveat/latin-700.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './globals.css'
import { Header } from '@/components/Header'
import { Motion } from '@/components/Motion'
import { profile } from '@/data/profile'
import { siteUrl } from '@/data/site'

// Anybody, by Tyler Finck. Its width axis does the stretching on this site.
const display = localFont({
  src: '../fonts/Anybody.woff2',
  variable: '--font-display',
  weight: '100 900',
  display: 'swap',
  declarations: [{ prop: 'font-stretch', value: '50% 150%' }],
})

const title = profile.name + ', accountant and full-stack developer'
const description =
  'Jamal Yaqoob is an accountant in Karachi who builds software: payroll, shop accounts, Android apps, computer vision and a 3D racing game. Available for work.'
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: '%s — Jamal Yaqoob' },
  description,
  authors: [{ name: profile.name }],
  openGraph: { type: 'website', title, description, siteName: profile.name },
  twitter: { card: 'summary_large_image' },
}
export const viewport: Viewport = {
  themeColor: '#2438e0',
}

// Apply the preference before first paint, including when storage is unavailable.
const theme = `(() => {
  let saved
  try { saved = localStorage.getItem('theme') } catch {}
  const dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  const root = document.documentElement
  root.dataset.theme = dark ? 'dark' : 'light'
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.add('motion')
    // If the page's own code never starts, show everything as it is.
    setTimeout(() => 'moving' in root.dataset || root.classList.remove('motion'), 7000)
  }
})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={display.variable} suppressHydrationWarning>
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
        <Motion />
      </body>
    </html>
  )
}
