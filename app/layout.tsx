import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://muhammad-anugrah.dev'),
  title: 'Muhammad Anugrah — AI Engineer & Full-Stack Developer',
  description:
    'Best Institute Graduate (GPA 3.84/4.00) at Institut Teknologi BJ Habibie. AI Engineer, Full-Stack Developer & Database Architect.',
  keywords: [
    'Muhammad Anugrah',
    'AI Engineer',
    'Full Stack Developer',
    'Database Engineer',
    'Best Graduate',
    'Portfolio',
  ],
  authors: [{ name: 'Muhammad Anugrah' }],
  openGraph: {
    title: 'Muhammad Anugrah — AI Engineer & Full-Stack Developer',
    description:
      'Best Institute Graduate (GPA 3.84/4.00). Production AI, Full-Stack Platforms & Database Systems.',
    type: 'website',
    locale: 'en_US',
  },
  robots: 'index, follow',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-[#050507] text-zinc-100 antialiased selection:bg-white selection:text-black">
        <div className="relative min-h-screen">
          {/* Ultra-subtle atmospheric gradient + hairline grid */}
          <div className="fixed inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-15%,rgba(129,140,248,0.12),transparent)] pointer-events-none" />
          <div className="fixed inset-0 bg-mono-grid bg-[size:48px_48px] opacity-25 pointer-events-none" />
          <div className="relative z-10">{children}</div>
        </div>
      </body>
    </html>
  )
}
