import type { MetadataRoute } from 'next'
import { projects } from '@/data/projects'
import { siteUrl } from '@/data/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/work', '/cv', ...projects.map(({ slug }) => '/work/' + slug)]
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }))
}
