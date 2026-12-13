import type { MetadataRoute } from 'next'
import { SERVICE_PAGES } from '@/data/service-pages'
import { getBooks, getPosts, SERVICES } from '@/lib/data'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.liventurindo.net'
  const [books, posts] = await Promise.all([getBooks(), getPosts()])

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/katalog`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/tentang-kami`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/kontak`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/layanan-jurnal`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/layanan-hki`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/layanan-paket-penerbitan`, changeFrequency: 'weekly', priority: 0.9 },
    ...SERVICE_PAGES.map((s) => ({
      url: `${baseUrl}/jasa/${s.slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    ...SERVICES.map((s) => ({
      url: `${baseUrl}/layanan/${s.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]

  const bookRoutes: MetadataRoute.Sitemap = books.map((book) => ({
    url: `${baseUrl}/katalog/${book.slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.publishedAt ? new Date(post.publishedAt) : undefined,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...staticRoutes, ...bookRoutes, ...postRoutes]
}
