import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar } from 'lucide-react'
import { getPostBySlug, SITE_INFO, type PostInlineSegment } from '@/lib/data'

function renderInlineSegments(segments?: PostInlineSegment[], fallbackText?: string) {
  if (!segments || segments.length === 0) return fallbackText
  return segments.map((seg, idx) => {
    const content = seg.bold ? (
      <strong key={idx} className="font-semibold text-slate-900">
        {seg.text}
      </strong>
    ) : (
      seg.text
    )
    if (!seg.href) {
      return <span key={idx}>{content}</span>
    }
    const isInternal = seg.href.startsWith('/') || seg.href.startsWith('https://www.liventurindo.net')
    const normalizedHref = seg.href.replace(/^https:\/\/www\.liventurindo\.net/, '') || '/'
    if (isInternal) {
      return (
        <Link
          key={idx}
          href={normalizedHref}
          className="font-semibold text-[#0f2942] underline decoration-amber-500 underline-offset-2 hover:text-amber-800"
        >
          {content}
        </Link>
      )
    }
    return (
      <a
        key={idx}
        href={seg.href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-[#0f2942] underline decoration-slate-400 underline-offset-2 hover:text-amber-800"
      >
        {content}
      </a>
    )
  })
}

export const revalidate = 60

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return { title: 'Artikel Tidak Ditemukan — Liventur Indo' }
  return {
    title: `${post.title} — Liventur Indo`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: 'article',
      title: `${post.title} — Liventur Indo`,
      description: post.excerpt,
      url: `https://www.liventurindo.net/blog/${post.slug}`,
      publishedTime: post.publishedAt || undefined,
    },
  }
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt || undefined,
    articleSection: post.category,
    url: `https://www.liventurindo.net/blog/${post.slug}`,
    publisher: {
      '@type': 'Organization',
      name: SITE_INFO.name,
      url: 'https://www.liventurindo.net',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.liventurindo.net/images/logo.png',
      },
    },
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Link
        href="/blog"
        className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0f2942]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Kembali ke Blog
      </Link>

      <div className="flex items-center gap-3 text-xs text-slate-500">
        <span className="rounded-full bg-amber-100 px-3 py-1 font-semibold text-amber-900">
          {post.category}
        </span>
        <time dateTime={post.publishedAt} className="inline-flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          {post.publishedAt}
        </time>
      </div>

      <h1 className="mt-4 font-serif text-3xl font-bold leading-snug text-slate-900 sm:text-4xl">
        {post.title}
      </h1>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700">
        {post.blocks && post.blocks.length > 0
          ? post.blocks.map((block, idx) => {
              if (block.type === 'h2') {
                return (
                  <h2
                    key={idx}
                    className="pt-4 font-serif text-2xl font-bold leading-snug text-slate-900"
                  >
                    {block.text}
                  </h2>
                )
              }
              if (block.type === 'h3') {
                return (
                  <h3 key={idx} className="pt-2 text-lg font-bold text-slate-900">
                    {block.text}
                  </h3>
                )
              }
              if (block.type === 'ul' && block.items) {
                return (
                  <ul key={idx} className="list-disc space-y-2 pl-5 text-slate-700">
                    {block.items.map((item, i) => (
                      <li key={i}>
                        {renderInlineSegments(block.itemSegments?.[i], item)}
                      </li>
                    ))}
                  </ul>
                )
              }
              if (block.link && block.text) {
                return (
                  <p
                    key={idx}
                    className="rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-3 text-sm text-slate-800"
                  >
                    Baca juga:{' '}
                    <Link
                      href={block.link.href}
                      className="font-semibold text-[#0f2942] underline decoration-amber-500 underline-offset-2 hover:text-amber-800"
                    >
                      {block.link.label}
                    </Link>
                  </p>
                )
              }
              return <p key={idx}>{renderInlineSegments(block.segments, block.text)}</p>
            })
          : (post.bodyParagraphs && post.bodyParagraphs.length > 0
              ? post.bodyParagraphs
              : [post.excerpt]
            ).map((para, idx) => <p key={idx}>{para}</p>)}
      </div>

      <aside className="mt-12 rounded-2xl bg-[#0f2942] p-6 text-white sm:p-8">
        <h2 className="font-serif text-2xl font-bold">Siap Menerbitkan Buku Anda?</h2>
        <p className="mt-2 text-sm text-slate-200">
          Konsultasikan naskah buku ajar, monograf, atau referensi ilmiah Anda bersama tim editorial Liventur Indo.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/kontak"
            className="rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-[#0b1f33] hover:bg-amber-300"
          >
            Hubungi Tim Editorial
          </Link>
          <Link
            href="/katalog"
            className="rounded-lg border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/15"
          >
            Lihat Katalog Buku
          </Link>
        </div>
      </aside>
    </article>
  )
}
