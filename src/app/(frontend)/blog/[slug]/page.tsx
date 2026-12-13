import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar } from 'lucide-react'
import { getPostBySlug, SITE_INFO } from '@/lib/data'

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
        {(post.bodyParagraphs && post.bodyParagraphs.length > 0
          ? post.bodyParagraphs
          : [post.excerpt]
        ).map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>
    </article>
  )
}
