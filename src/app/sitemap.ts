import type { MetadataRoute } from 'next'
import { projects, thisSite } from '@/data/projects'
import { siteUrl } from '@/data/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/work', '/cv', ...[...projects, thisSite].map(({ slug }) => '/work/' + slug)]
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }))
}
