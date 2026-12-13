import Link from 'next/link'
import type { BookItem } from '@/lib/data'

export function formatRupiah(amount: number): string {
  if (!amount || amount <= 0) return 'Hubungi Kami'
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function BookCard({ book }: { book: BookItem }) {
  return (
    <Link
      href={`/katalog/${book.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100">
        {book.coverUrl ? (
          <img
            src={book.coverUrl}
            alt={book.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-4 text-center text-sm text-slate-400">
            {book.title}
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-[#0f2942]/90 px-2.5 py-1 text-[11px] font-medium text-amber-200 backdrop-blur-sm">
          {book.genre}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500">
          <span>{book.publishedYear}</span>
          <span>{book.dimensions || 'B5'}</span>
        </div>
        <h3 className="line-clamp-2 text-base font-bold leading-snug text-slate-900 group-hover:text-[#0f2942]">
          {book.title}
        </h3>
        <p className="mt-1.5 line-clamp-1 text-xs text-slate-600">{book.author}</p>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3 mt-4">
          <span className="text-sm font-semibold text-[#0f2942]">
            {formatRupiah(book.price)}
          </span>
          <span className="text-xs font-semibold text-amber-700 group-hover:translate-x-0.5 transition-transform">
            Lihat Detail &rarr;
          </span>
        </div>
      </div>
    </Link>
  )
}
