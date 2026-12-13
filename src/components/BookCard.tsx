import Image from 'next/image'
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
          <Image
            src={book.coverUrl}
            alt={`Sampul buku ${book.title} oleh ${book.author}`}
            width={360}
            height={480}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-4 text-center text-sm text-slate-400">
            {book.title}
          </div>
        )}
        <span className="absolute left-2 top-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-[#0f2942]/90 px-2 py-0.5 text-[10px] font-medium text-amber-200 backdrop-blur-sm sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[11px]">
          {book.genre}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="mb-1 flex items-center justify-between text-[11px] text-slate-500 sm:mb-1.5 sm:text-xs">
          <span>{book.publishedYear}</span>
          <span>{book.dimensions || 'B5'}</span>
        </div>
        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-slate-900 group-hover:text-[#0f2942] sm:text-base">
          {book.title}
        </h3>
        <p className="mt-1 line-clamp-1 text-[11px] text-slate-600 sm:mt-1.5 sm:text-xs">{book.author}</p>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-2.5 mt-3 sm:pt-3 sm:mt-4">
          <span className="text-xs font-semibold text-[#0f2942] sm:text-sm">
            {formatRupiah(book.price)}
          </span>
          <span className="text-[11px] font-semibold text-amber-700 group-hover:translate-x-0.5 transition-transform sm:text-xs">
            <span className="sm:hidden">Detail &rarr;</span>
            <span className="hidden sm:inline">Lihat Detail &rarr;</span>
          </span>
        </div>
      </div>
    </Link>
  )
}
