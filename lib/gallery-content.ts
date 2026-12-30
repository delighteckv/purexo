import { cms } from '@/lib/cms'

export type GalleryCategory = 'Wedding' | 'Corporate event' | 'Birthday & family celebration' | 'Food & service'

export type GalleryItem = {
  id: string
  title: string
  description: string
  status: 'draft' | 'published'
  category: GalleryCategory
  image: string
  imageAlt: string
  featured: boolean
  order: number
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  const entries = await cms.getEntries('gallery')

  return entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ slug, data }) => ({ id: slug, ...data }))
}
