import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Liventur Indo - Penerbit Buku Akademik Terkemuka',
  description:
    'Penerbit nasional independen yang menerbitkan buku akademik, referensi ilmiah, media elektronik, dan jurnal berkualitas.',
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
