import type { MetadataRoute } from 'next'
import { PROJECTS } from './projects'
import { SITE_URL } from './site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', ...PROJECTS.map((project) => project.href)].map((path) => ({ url: `${SITE_URL}${path}` }))
}
