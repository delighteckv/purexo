import type { MetadataRoute } from 'next'
import { publishVerifiedSite, siteUrl, servicePages } from '@/lib/site-content'
export default function sitemap(): MetadataRoute.Sitemap {
  if (!publishVerifiedSite) return []
  const paths = ['/', '/services', ...servicePages.map((service) => `/services/${service.slug}`), '/menus', '/gallery', '/about', '/service-areas', '/contact', '/get-a-quote', '/privacy']
  return paths.map((path) => ({ url: `${siteUrl}${path}` }))
}
