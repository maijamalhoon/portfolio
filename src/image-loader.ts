import type { ImageLoaderProps } from 'next/image'

/** On Cloudflare the pictures are made in every width while the site is built (tools/cloudflare.mjs). */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  return `/sized${src.replace(/\.\w+$/, '')}-${width}.webp`
}
