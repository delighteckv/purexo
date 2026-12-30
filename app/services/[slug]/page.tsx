import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContentPage } from '@/components/content-page'
import { SiteFrame } from '@/components/site-frame'
import { business, menus, servicePages, siteUrl } from '@/lib/site-content'

export function generateStaticParams() { return servicePages.map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const page = servicePages.find((item) => item.slug === slug)
  return page ? { title: `${page.title} in Pune & PCMC`, description: page.answer, alternates: { canonical: `/services/${slug}` }, openGraph: { title: `${page.title} in Pune & PCMC | Purexo`, description: page.answer } } : {}
}
export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = servicePages.find((item) => item.slug === slug)
  if (!service) notFound()
  const sample = menus.find((menu) => menu.id === service.menuId)!
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', '@id': `${siteUrl}/services/${slug}#service`, name: service.title, serviceType: service.title, description: service.answer, provider: { '@id': `${siteUrl}/#organization`, '@type': 'Organization', name: business.name }, areaServed: business.serviceArea.map((name) => ({ '@type': 'AdministrativeArea', name })), url: `${siteUrl}/services/${slug}` },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl }, { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` }, { '@type': 'ListItem', position: 3, name: service.title, item: `${siteUrl}/services/${slug}` }] },
  ] }
  const sections = [
    { title: 'Plan around the event, not a fixed package', body: service.insight },
    { title: 'What helps shape a useful quote?', body: 'Guest count, menu choices, service style, staffing and venue logistics all affect planning and cost. Share what you know; you can leave the rest open for discussion.' },
    { title: 'A sample to make it concrete', body: `${sample.title} is an illustrative menu only. Dishes and availability need confirmation, and you can change dishes in the planner before asking for a quote.` },
  ]
  const occasion = service.menuId === 'wedding' ? 'Wedding' : service.menuId === 'corporate' ? 'Corporate event' : 'Birthday & family celebration'
  return <SiteFrame><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /><ContentPage eyebrow={service.title} title={service.h1} intro={service.answer} sections={sections} image={sample.image} imageAlt={sample.imageAlt} faq={[...service.questions]} menuId={service.menuId} href={`/get-a-quote?occasion=${encodeURIComponent(occasion)}&menu=${service.menuId}`} cta="Get a quote for this event" /></SiteFrame>
}
