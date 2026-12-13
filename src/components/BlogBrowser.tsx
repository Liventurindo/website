'use client'

import { useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Calendar, ChevronLeft, ChevronRight } from 'lucide-react'
import type { PostItem } from '@/lib/data'

interface BlogBrowserProps {
  posts: PostItem[]
  perPage?: number
}

export function BlogBrowser({ posts, perPage = 9 }: BlogBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [currentPage, setCurrentPage] = useState(1)
  const listTopRef = useRef<HTMLDivElement>(null)

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category).filter(Boolean)))
    return ['Semua', ...unique.sort()]
  }, [posts])

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'Semua') return posts
    return posts.filter((p) => p.category === selectedCategory)
  }, [posts, selectedCategory])

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / perPage))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * perPage
  const visiblePosts = filteredPosts.slice(startIndex, startIndex + perPage)

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    const next = Math.min(Math.max(1, page), totalPages)
    setCurrentPage(next)
    listTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const showingFrom = filteredPosts.length === 0 ? 0 : startIndex + 1
  const showingTo = Math.min(startIndex + perPage, filteredPosts.length)

  return (
    <div ref={listTopRef} className="space-y-8 scroll-mt-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori artikel">
          {categories.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                aria-pressed={active}
                className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#0f2942] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0f2942]/40 hover:text-[#0f2942]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        <p className="shrink-0 text-sm text-slate-600">
          Menampilkan{' '}
          <span className="font-semibold text-slate-900">
            {showingFrom}–{showingTo}
          </span>{' '}
          dari <span className="font-semibold text-slate-900">{filteredPosts.length}</span> artikel
        </p>
      </div>

      {visiblePosts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-3">
          {visiblePosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-900">
                  {post.category}
                </span>
                <time dateTime={post.publishedAt} className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.publishedAt}
                </time>
              </div>

              <h2 className="mt-4 font-serif text-xl font-bold leading-snug text-slate-900 group-hover:text-[#0f2942]">
                {post.title}
              </h2>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                {post.excerpt}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f2942]">
                Baca Selengkapnya <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-base font-medium text-slate-700">
            Belum ada artikel pada kategori ini.
          </p>
        </div>
      )}

      {totalPages > 1 && (
        <nav
          aria-label="Navigasi halaman blog"
          className="flex flex-wrap items-center justify-center gap-2 pt-4"
        >
          <button
            type="button"
            onClick={() => handlePageChange(safePage - 1)}
            disabled={safePage <= 1}
            aria-label="Halaman sebelumnya"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Sebelumnya</span>
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
              const isCurrent = pageNum === safePage
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => handlePageChange(pageNum)}
                  aria-label={`Halaman ${pageNum}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`inline-flex h-[44px] min-w-[44px] items-center justify-center rounded-lg px-3 text-sm font-semibold transition ${
                    isCurrent
                      ? 'bg-[#0f2942] text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {pageNum}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => handlePageChange(safePage + 1)}
            disabled={safePage >= totalPages}
            aria-label="Halaman berikutnya"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span className="hidden sm:inline">Berikutnya</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  )
}
