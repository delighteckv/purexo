import type { MetadataRoute } from 'next'
import { publishVerifiedSite, siteUrl } from '@/lib/site-content'
export default function robots(): MetadataRoute.Robots {
  if (!publishVerifiedSite) return { rules: [{ userAgent: '*', disallow: '/' }, { userAgent: 'OAI-SearchBot', disallow: '/' }], host: siteUrl }
  return { rules: [{ userAgent: '*', allow: '/' }, { userAgent: 'Googlebot', allow: '/' }, { userAgent: 'Bingbot', allow: '/' }, { userAgent: 'OAI-SearchBot', allow: '/' }], sitemap: `${siteUrl}/sitemap.xml`, host: siteUrl }
}
