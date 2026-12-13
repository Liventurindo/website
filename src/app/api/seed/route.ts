import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import booksSeed from '@/data/books-seed.json'
import { SEED_POSTS } from '@/lib/data'

function toLexicalContent(paragraphs: string[]) {
  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children: paragraphs.map((text) => ({
        type: 'paragraph',
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        textFormat: 0,
        textStyle: '',
        children: [
          {
            detail: 0,
            format: 0,
            mode: 'normal',
            style: '',
            text,
            type: 'text',
            version: 1,
          },
        ],
      })),
    },
  }
}

export async function POST() {
  if (!process.env.DATABASE_URI) {
    return NextResponse.json(
      { ok: false, message: 'DATABASE_URI belum dikonfigurasi di environment variables.' },
      { status: 400 },
    )
  }

  try {
    const payload = await getPayload({ config })
    let booksCreated = 0
    let postsCreated = 0

    for (const book of booksSeed) {
      const existing = await payload.find({
        collection: 'books',
        where: { slug: { equals: book.slug } },
        limit: 1,
      })
      if (existing.docs.length > 0) continue

      await payload.create({
        collection: 'books',
        data: {
          externalId: book.externalId,
          title: book.title,
          slug: book.slug,
          author: book.author,
          publishedYear: book.publishedYear,
          isbn: book.isbn,
          genre: book.genre,
          synopsis: book.synopsis,
          coverUrl: book.coverUrl,
          previewPdfUrl: book.previewPdfUrl,
          pageCount: book.pageCount,
          dimensions: book.dimensions,
          price: book.price,
          stock: book.stock,
          status: book.status as 'Tersedia' | 'Dalam Proses' | 'Habis',
          featured: (book.externalId ?? 99) <= 4,
        },
      })
      booksCreated++
    }

    for (const post of SEED_POSTS) {
      const existing = await payload.find({
        collection: 'posts',
        where: { slug: { equals: post.slug } },
        limit: 1,
      })
      if (existing.docs.length > 0) continue

      await payload.create({
        collection: 'posts',
        data: {
          title: post.title,
          slug: post.slug,
          category: post.category,
          excerpt: post.excerpt,
          publishedAt: post.publishedAt,
          content: toLexicalContent(post.bodyParagraphs || [post.excerpt]),
        },
      })
      postsCreated++
    }

    return NextResponse.json({
      ok: true,
      message: `Seed selesai: ${booksCreated} buku & ${postsCreated} artikel ditambahkan.`,
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal menjalankan seed.'
    return NextResponse.json({ ok: false, message }, { status: 500 })
  }
}
