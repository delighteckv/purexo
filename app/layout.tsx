import { DM_Sans, Fraunces, Noto_Sans_Devanagari } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { business, publishVerifiedSite, siteUrl } from '@/lib/site-content'
import { LanguageProvider } from '@/components/language-provider'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' })
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap' })
const notoDevanagari = Noto_Sans_Devanagari({ subsets: ['devanagari'], variable: '--font-noto-devanagari', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Catering in Pune & PCMC for Weddings and Events | Purexo', template: '%s | Purexo Catering Services' },
  description: 'Plan a wedding, corporate or family celebration menu with Purexo Catering Services in Pune and Pimpri-Chinchwad (PCMC). Explore sample menus and request a quote.',
  applicationName: business.name,
  robots: publishVerifiedSite ? { index: true, follow: true, googleBot: { index: true, follow: true } } : { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: { type: 'website', locale: 'en_IN', siteName: business.name, title: 'Catering in Pune & PCMC | Purexo', description: 'Thoughtful catering for weddings, workdays and family celebrations.', images: [{ url: '/images/puran-poli-thali.png', width: 1536, height: 1024, alt: 'Puran poli with ghee on a brass thali' }] },
  twitter: { card: 'summary_large_image', title: 'Purexo Catering Services', description: 'Wedding and event catering in Pune & PCMC.', images: ['/images/puran-poli-thali.png'] },
  alternates: { canonical: '/' },
  icons: { icon: '/images/purexo-group-symbol.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#FBF6EC', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN" className="bg-background" data-scroll-behavior="smooth"><body className={`${dmSans.variable} ${fraunces.variable} ${notoDevanagari.variable} font-sans antialiased`}><LanguageProvider>{children}</LanguageProvider></body></html>
}
