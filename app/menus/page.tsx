import type { Metadata } from 'next'
import { MenuPlanner } from '@/components/menu-planner'
import { SiteFrame } from '@/components/site-frame'
import { getMenuCatalog } from '@/lib/menu-content'
export const metadata: Metadata = { title: 'Build Your Catering Menu in Pune', description: 'Explore sample wedding, corporate and birthday menus, then add, swap or remove dishes in the Purexo menu planner.', alternates: { canonical: '/menus' } }
export default async function MenusPage() {
  const menuItems = await getMenuCatalog()
  return <SiteFrame><main><MenuPlanner menuItems={menuItems} /></main></SiteFrame>
}
