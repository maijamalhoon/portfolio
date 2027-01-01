import type { ImageLoaderProps } from 'next/image'

/** When the site is written out as files, the pictures are made in every width while the site is built (tools/cloudflare.mjs). */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  return `/sized${src.replace(/\.\w+$/, '')}-${width}.webp`
}
