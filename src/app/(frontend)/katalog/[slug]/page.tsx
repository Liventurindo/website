import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, BookOpen, ExternalLink, FileText, MessageCircle } from 'lucide-react'
import { formatRupiah } from '@/components/BookCard'
import { getBookBySlug, SITE_INFO } from '@/lib/data'

export const revalidate = 60

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const book = await getBookBySlug(slug)
  if (!book) return { title: 'Buku Tidak Ditemukan — Liventur Indo' }
  const description = book.synopsis?.slice(0, 155) || `Buku ${book.title} oleh ${book.author}`
  return {
    title: `${book.title} — Liventur Indo`,
    description,
    alternates: {
      canonical: `/katalog/${book.slug}`,
    },
    openGraph: {
      type: 'book',
      title: `${book.title} — Liventur Indo`,
      description,
      url: `https://www.liventurindo.net/katalog/${book.slug}`,
      images: book.coverUrl ? [{ url: book.coverUrl, alt: book.title }] : undefined,
    },
  }
}

export default async function BookDetailPage({ params }: Props) {
  const { slug } = await params
  const book = await getBookBySlug(slug)

  if (!book) {
    notFound()
  }

  const waMessage = encodeURIComponent(
    `Halo Liventur Indo, saya tertarik dengan buku "${book.title}" (Penulis: ${book.author}). Mohon informasi pemesanannya.`,
  )

  const bookJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: book.title,
    author: {
      '@type': 'Person',
      name: book.author,
    },
    isbn: book.isbn || undefined,
    numberOfPages: book.pageCount || undefined,
    datePublished: String(book.publishedYear),
    genre: book.genre,
    description: book.synopsis,
    image: book.coverUrl || undefined,
    url: `https://www.liventurindo.net/katalog/${book.slug}`,
    publisher: {
      '@type': 'Organization',
      name: SITE_INFO.name,
      url: 'https://www.liventurindo.net',
    },
    ...(book.price > 0
      ? {
          offers: {
            '@type': 'Offer',
            price: book.price,
            priceCurrency: 'IDR',
            availability: 'https://schema.org/InStock',
          },
        }
      : {}),
  }

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd) }}
      />
      <Link
        href="/katalog"
        className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0f2942]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Kembali ke Katalog
      </Link>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="aspect-[3/4] w-full bg-slate-100">
              {book.coverUrl ? (
                <Image
                  src={book.coverUrl}
                  alt={`Sampul buku ${book.title} oleh ${book.author}`}
                  width={480}
                  height={640}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  priority
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center p-6 text-center text-slate-400">
                  <BookOpen className="h-12 w-12" />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#0f2942] px-3 py-1 text-xs font-semibold text-amber-300">
              {book.genre}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              Tahun {book.publishedYear}
            </span>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              {book.status || 'Tersedia'}
            </span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-bold leading-snug text-slate-900 sm:text-4xl">
            {book.title}
          </h1>
          <p className="mt-2 text-base font-medium text-slate-600">
            Penulis: <span className="text-slate-900">{book.author}</span>
          </p>

          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Harga Buku
            </div>
            <div className="mt-1 text-2xl font-bold text-[#0f2942]">
              {formatRupiah(book.price)}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`${SITE_INFO.whatsappUrl}?text=${waMessage}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0f2942] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#183d61]"
              >
                <MessageCircle className="h-4 w-4" />
                Pesan / Tanya via WhatsApp
              </a>

              {book.previewPdfUrl && (
                <a
                  href={book.previewPdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  <FileText className="h-4 w-4 text-amber-700" />
                  Preview PDF
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>
              )}
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-lg font-bold text-slate-900">Sinopsis</h2>
            <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:text-base">
              {book.synopsis || 'Sinopsis buku belum tersedia.'}
            </p>
          </div>

          <div className="mt-8">
            <h2 className="mb-3 text-lg font-bold text-slate-900">Spesifikasi Buku</h2>
            <dl className="grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-4">
              <div>
                <dt className="text-xs text-slate-500">ISBN</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">
                  {book.isbn || 'Dalam Proses'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Tahun Terbit</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">
                  {book.publishedYear}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Jumlah Halaman</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">
                  {book.pageCount ? `${book.pageCount} hlm` : '-'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Ukuran</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">
                  {book.dimensions || 'B5'}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </article>
  )
}
