import './globals.css'
import type { Metadata } from 'next'
import { defaultDescription, defaultTitle, siteName, siteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: defaultTitle,
  description: defaultDescription,
  metadataBase: new URL(siteUrl),
  openGraph: { title: defaultTitle, description: defaultDescription, siteName, type: 'website', url: siteUrl },
  twitter: { card: 'summary_large_image', title: defaultTitle, description: defaultDescription }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-neutral-50 text-neutral-900">{children}</body>
    </html>
  )
}
