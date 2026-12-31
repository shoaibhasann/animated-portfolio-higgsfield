import type { Metadata, Viewport } from 'next'
import { Schibsted_Grotesk } from 'next/font/google'
import { DESCRIPTION, SITE_URL, TITLE } from './site'
import './globals.css'

const site = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-site', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/', siteName: 'Shoaib Ansari', type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={site.variable}>
      <body className="bg-ground font-sans text-body text-ink">{children}</body>
    </html>
  )
}
