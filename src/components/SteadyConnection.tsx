'use client'

import { useEffect } from 'react'

/** Turns on public/sw.js, which tries again when the connection drops. Only at the site's own address. */
export function SteadyConnection({ origin }: { origin: string }) {
  useEffect(() => {
    if (!('serviceWorker' in navigator) || location.origin !== origin) return
    const start = () =>
      void navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch(() => {})
    if (document.readyState === 'complete') {
      start()
      return
    }
    addEventListener('load', start, { once: true })
    return () => removeEventListener('load', start)
  }, [origin])

  return null
}
