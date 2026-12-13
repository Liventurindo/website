import type { Metadata } from 'next'
import { CatalogBrowser } from '@/components/CatalogBrowser'
import { getBooks } from '@/lib/data'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Katalog Buku — Liventur Indo',
  description: 'Katalog lengkap buku akademik, monograf, dan referensi ilmiah terbitan Liventur Indo.',
  alternates: {
    canonical: '/katalog',
  },
}

export default async function KatalogPage() {
  const books = await getBooks()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-10">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
          Katalog Publikasi
        </span>
        <h1 className="mt-1 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
          Katalog Buku Akademik
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          Temukan buku referensi, monograf, dan kajian ilmiah berkualitas dari para akademisi dan peneliti Indonesia.
        </p>
      </div>

      <CatalogBrowser books={books} />
    </div>
  )
}
