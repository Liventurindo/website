'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import type { BookItem } from '@/lib/data'
import { BookCard } from '@/components/BookCard'

export function CatalogBrowser({ books }: { books: BookItem[] }) {
  const [query, setQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('Semua')
  const [selectedYear, setSelectedYear] = useState('Semua')

  const genres = useMemo(() => {
    const set = new Set(books.map((b) => b.genre).filter(Boolean))
    return ['Semua', ...Array.from(set).sort()]
  }, [books])

  const years = useMemo(() => {
    const set = new Set(books.map((b) => String(b.publishedYear)).filter(Boolean))
    return ['Semua', ...Array.from(set).sort((a, b) => Number(b) - Number(a))]
  }, [books])

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim()
    return books.filter((book) => {
      const matchQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.genre.toLowerCase().includes(q)
      const matchGenre = selectedGenre === 'Semua' || book.genre === selectedGenre
      const matchYear =
        selectedYear === 'Semua' || String(book.publishedYear) === selectedYear
      return matchQuery && matchGenre && matchYear
    })
  }, [books, query, selectedGenre, selectedYear])

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:gap-4 sm:p-4 md:grid-cols-4">
        <div className="relative col-span-2">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul buku, penulis, atau bidang ilmu..."
            className="min-h-[44px] w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none focus:border-[#0f2942] focus:bg-white"
          />
        </div>

        <select
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
          aria-label="Filter Genre"
          className="min-h-[44px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-800 outline-none focus:border-[#0f2942] focus:bg-white sm:px-3.5 sm:text-sm"
        >
          {genres.map((g) => (
            <option key={g} value={g}>
              Bidang: {g}
            </option>
          ))}
        </select>

        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          aria-label="Filter Tahun"
          className="min-h-[44px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-800 outline-none focus:border-[#0f2942] focus:bg-white sm:px-3.5 sm:text-sm"
        >
          {years.map((y) => (
            <option key={y} value={y}>
              Tahun: {y}
            </option>
          ))}
        </select>
      </div>

      <p className="text-sm text-slate-600">
        Menampilkan <span className="font-semibold text-slate-900">{filtered.length}</span> dari{' '}
        {books.length} buku terbitan Liventur Indo
      </p>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {filtered.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-base font-medium text-slate-700">
            Tidak ada buku yang cocok dengan pencarian Anda.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setSelectedGenre('Semua')
              setSelectedYear('Semua')
            }}
            className="mt-4 rounded-lg bg-[#0f2942] px-4 py-2 text-sm font-semibold text-white"
          >
            Reset Filter
          </button>
        </div>
      )}
    </div>
  )
}
