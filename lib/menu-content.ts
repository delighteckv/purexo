import { cms } from '@/lib/cms'

export type MenuCatalogItem = {
  id: string
  title: string
  status: 'draft' | 'published'
  diet: 'veg' | 'nonveg'
  course: string
  image: string
  imageAlt: string
  order: number
}

export async function getMenuCatalog(): Promise<MenuCatalogItem[]> {
  const entries = await cms.getEntries('menuItems')
  return entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ slug, data }) => ({ id: slug, ...data }))
}
