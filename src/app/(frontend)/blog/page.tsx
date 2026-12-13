import type { Metadata } from 'next'
import { BlogBrowser } from '@/components/BlogBrowser'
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

      <BlogBrowser posts={posts} perPage={9} />
    </div>
  )
}
