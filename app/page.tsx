import { HomePage } from '@/components/home-page'
import { SiteFrame } from '@/components/site-frame'
import { business, siteUrl } from '@/lib/site-content'
import { getGalleryItems } from '@/lib/gallery-content'

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': `${siteUrl}/#organization`, name: business.name, url: siteUrl, areaServed: business.serviceArea.map((name) => ({ '@type': 'AdministrativeArea', name })) },
    { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: business.name, url: siteUrl, publisher: { '@id': `${siteUrl}/#organization` }, inLanguage: 'en-IN' },
  ],
}
export default async function Page() {
  const gallery = await getGalleryItems()
  const slides = gallery.filter((item) => item.featured).slice(0, 5)

  return <SiteFrame><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /><HomePage slides={slides} /></SiteFrame>
}
