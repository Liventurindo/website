import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.liventurindo.net'),
  title: 'Liventur Indo - Penerbit Buku Akademik Terkemuka',
  description:
    'Penerbit nasional independen yang menerbitkan buku akademik, referensi ilmiah, media elektronik, dan jurnal berkualitas.',
  alternates: {
    canonical: './',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://www.liventurindo.net',
    siteName: 'Liventur Indo',
    title: 'Liventur Indo - Penerbit Buku Akademik Terkemuka',
    description:
      'Penerbit nasional independen yang menerbitkan buku akademik, referensi ilmiah, media elektronik, dan jurnal berkualitas.',
    images: [
      {
        url: '/images/logo.png',
        width: 192,
        height: 192,
        alt: 'Logo Liventur Indo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Liventur Indo - Penerbit Buku Akademik Terkemuka',
    description:
      'Penerbit nasional independen yang menerbitkan buku akademik, referensi ilmiah, media elektronik, dan jurnal berkualitas.',
    images: ['/images/logo.png'],
  },
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0f2942] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Lewati ke konten utama
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
