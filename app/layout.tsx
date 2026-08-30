import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://muhammad-anugrah.dev'),
  title: 'Muhammad Anugrah | AI Engineer & Full Stack Developer',
  description: 'Portfolio of Muhammad Anugrah — AI Engineer, Full Stack Developer, Data Engineer, and System & Database Administrator.',
  keywords: ['Muhammad Anugrah', 'AI Engineer', 'Full Stack Developer', 'Data Engineer', 'Database Engineer', 'Portfolio', 'Next.js'],
  authors: [{ name: 'Muhammad Anugrah' }],
  creator: 'Muhammad Anugrah',
  publisher: 'Muhammad Anugrah',
  openGraph: {
    title: 'Muhammad Anugrah | AI Engineer & Full Stack Developer',
    description: 'Portfolio of Muhammad Anugrah — AI Engineer, Full Stack Developer, Data Engineer, and System & Database Administrator.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Anugrah | AI Engineer & Full Stack Developer',
    description: 'Portfolio of Muhammad Anugrah — AI Engineer, Full Stack Developer, Data Engineer, and System & Database Administrator.',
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
      <body className="bg-[#050505] text-zinc-100 antialiased selection:bg-white selection:text-black">
        <div className="relative min-h-screen">
          <div className="fixed inset-0 bg-mono-grid bg-[size:40px_40px] opacity-40 pointer-events-none" />
          <div className="relative z-10">
            {children}
          </div>
        </div>
      </body>
    </html>
  )
} 