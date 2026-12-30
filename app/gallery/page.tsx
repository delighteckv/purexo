import type { Metadata } from 'next'
import { SiteFrame } from '@/components/site-frame'
import { GalleryViewer } from '@/components/gallery-viewer'
import { LocalizedText } from '@/components/localized-text'
import { getGalleryItems } from '@/lib/gallery-content'
export const metadata: Metadata = { title: 'Catering Food Gallery', description: 'Browse illustrative sample food and serving images for wedding, corporate and family catering menus in Pune.', alternates: { canonical: '/gallery' } }
export default async function GalleryPage() {
  const galleryItems = await getGalleryItems()
  return <SiteFrame><main className="wrap min-h-[70vh] py-10 md:py-16"><p className="eyebrow"><LocalizedText text="A look at the table" /></p><h1 className="display mt-3 text-5xl text-[#4e374f] md:text-7xl"><LocalizedText text="Food, in good company." /></h1><p className="mt-5 max-w-2xl text-[#6c5f58]"><LocalizedText text="Browse illustrative catering scenes across weddings, office lunches and family gatherings. These images are ideas, not records of past Purexo events." /></p><GalleryViewer items={galleryItems} /></main></SiteFrame>
}
