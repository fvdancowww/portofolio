import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Muhammad Anugrah Portfolio',
  description: 'Personal portfolio website of Muhammad Anugrah.',
  keywords: ['portfolio', 'web developer', 'personal website', 'projects', 'resume'],
  authors: [{ name: 'Muhammad Anugrah' }],
  creator: 'Muhammad Anugrah',
  publisher: 'Muhammad Anugrah',
  openGraph: {
    title: 'Muhammad Anugrah Portfolio',
    description: 'Personal portfolio website of Muhammad Anugrah.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Anugrah Portfolio',
    description: 'Personal portfolio website of Muhammad Anugrah.',
  },
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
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
      <body className="bg-cyber-bg text-white antialiased">
        <div className="relative min-h-screen">
          <div className="fixed inset-0 bg-cyber-grid bg-[size:50px_50px] opacity-20 pointer-events-none" />
          <div className="relative z-10">
            {children}
          </div>
        </div>
      </body>
    </html>
  )
} 