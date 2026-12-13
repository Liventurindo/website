import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, ArrowRight } from 'lucide-react'
import { getPosts } from '@/lib/data'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Blog & Artikel — Liventur Indo',
  description: 'Artikel seputar dunia penerbitan buku akademik, penulisan ilmiah, dan pengelolaan jurnal.',
  alternates: {
    canonical: '/blog',
  },
}

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-10">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
          Wawasan Akademik
        </span>
        <h1 className="mt-1 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
          Blog & Artikel
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          Panduan penulisan, informasi ISBN, serta kabar terbaru dari dunia penerbitan ilmiah.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {posts.map((post) => (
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
              Baca Selengkapnya <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
