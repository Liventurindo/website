import { getPayload } from 'payload'
import config from '@payload-config'
import booksSeed from '@/data/books-seed.json'

export interface BookItem {
  id: string | number
  externalId?: number | null
  title: string
  slug: string
  author: string
  publishedYear: number
  isbn: string
  genre: string
  synopsis: string
  coverUrl: string
  previewPdfUrl?: string
  pageCount?: number | null
  dimensions?: string
  price: number
  stock?: number | null
  status: string
  featured?: boolean
}

export interface PostInlineSegment {
  text: string
  bold?: boolean
  href?: string
}

export interface PostBlock {
  type: 'h2' | 'h3' | 'p' | 'ul'
  text?: string
  segments?: PostInlineSegment[]
  items?: string[]
  itemSegments?: PostInlineSegment[][]
  link?: { label: string; href: string }
}

export interface PostItem {
  id: string
  title: string
  slug: string
  category: string
  excerpt: string
  publishedAt: string
  bodyParagraphs?: string[]
  blocks?: PostBlock[]
}

export const SITE_INFO = {
  name: 'Liventur Indo',
  tagline: 'Penerbit Buku Akademik Terkemuka',
  heroTitle: 'Menerbitkan Karya Ilmiah Berkualitas',
  heroSubtitle:
    'Penerbit nasional independen yang berdedikasi menerbitkan buku-buku akademik, referensi ilmiah, media elektronik, dan jurnal berkualitas untuk akademisi dan masyarakat luas.',
  address: 'Jl. Cagak Cigentur - Paseh, Kabupaten Bandung, Jawa Barat',
  phone: '081221759136',
  whatsappUrl: 'https://wa.me/6281221759136',
  email: 'liventurindo@gmail.com',
  hours: [
    { day: 'Senin – Jumat', time: '08:00 – 17:00' },
    { day: 'Sabtu', time: '09:00 – 15:00' },
    { day: 'Minggu', time: 'Tutup' },
  ],
}

export const SERVICES = [
  {
    slug: 'penerbitan-buku',
    title: 'Penerbitan Buku',
    shortDesc:
      'Layanan penerbitan buku ajar, monograf, referensi, dan prosiding ber-ISBN resmi dengan standar editing dan tata letak akademik.',
    highlights: [
      'Pengurusan ISBN resmi Perpustakaan Nasional RI',
      'Penyuntingan naskah (copyediting & proofreading)',
      'Desain sampul profesional dan tata letak (layout) siap cetak',
      'Distribusi cetak dan katalog digital nasional',
    ],
  },
  {
    slug: 'media-elektronik',
    title: 'Media Elektronik',
    shortDesc:
      'Transformasi karya tulis ke format buku elektronik (e-book) dan publikasi digital yang mudah diakses lintas perangkat.',
    highlights: [
      'Konversi naskah ke format EPUB & PDF interaktif',
      'Proteksi dan pengindeksan metadata digital',
      'Integrasi preview online untuk pembaca dan mahasiswa',
      'Distribusi ke repositori dan platform baca digital',
    ],
  },
  {
    slug: 'jurnal-ilmiah',
    title: 'Jurnal Ilmiah',
    shortDesc:
      'Pendampingan pengelolaan, penerbitan, dan tata kelola jurnal ilmiah berbasis OJS untuk perguruan tinggi dan lembaga riset.',
    highlights: [
      'Setup dan pengelolaan Open Journal Systems (OJS)',
      'Pendampingan penyusunan gaya selingkung dan template artikel',
      'Manajemen alur peer-review dan DOI',
      'Persiapan akreditasi SINTA dan indeksasi ilmiah',
    ],
  },
]

export const SEED_POSTS: PostItem[] = [
  {
    id: 'post-1',
    title: 'Panduan Mengubah Disertasi atau Tesis Menjadi Buku Monograf Ber-ISBN',
    slug: 'panduan-mengubah-disertasi-menjadi-buku-monograf',
    category: 'Tips Penulisan',
    excerpt:
      'Langkah praktis menyusun ulang bab penelitian akademik agar lebih komunikatif, terstruktur, dan memenuhi standar buku referensi atau monograf.',
    publishedAt: '2025-02-10',
    bodyParagraphs: [
      'Banyak karya ilmiah berkualitas dari tugas akhir, tesis, maupun disertasi yang hanya tersimpan di perpustakaan kampus. Mengubahnya menjadi buku monograf atau buku referensi ber-ISBN memperluas dampak keilmuan sekaligus menunjang angka kredit dosen.',
      'Langkah pertama adalah merombak gaya bahasa laporan penelitian yang kaku menjadi narasi ilmiah yang mengalir. Hilangkan bagian administratif seperti rumusan masalah bernomor atau tabel uji instrumen mentah yang tidak relevan bagi pembaca umum.',
      'Pastikan sistematika bab disusun secara tematis, dilengkapi pengantar konteks yang kuat, serta daftar pustaka mutakhir. Tim editorial Liventur Indo siap mendampingi proses penyuntingan hingga terbitnya ISBN resmi.',
    ],
  },
  {
    id: 'post-2',
    title: 'Perbedaan Buku Ajar, Buku Referensi, dan Monograf dalam Penilaian Akademik',
    slug: 'perbedaan-buku-ajar-buku-referensi-dan-monograf',
    category: 'Akademik',
    excerpt:
      'Memahami karakteristik, struktur wajib, serta bobot kredit masing-masing jenis buku akademik sesuai pedoman Dikti.',
    publishedAt: '2025-01-24',
    bodyParagraphs: [
      'Dalam dunia perguruan tinggi, dosen sering dihadapkan pada pilihan menerbitkan buku ajar, buku referensi, atau monograf. Ketiganya memiliki fungsi pedagogis dan bobot penilaian yang berbeda.',
      'Buku ajar disusun mengikuti Rencana Pembelajaran Semester (RPS) untuk mahasiswa, lengkap dengan tujuan pembelajaran dan soal latihan. Sementara buku referensi membahas satu bidang keilmuan secara luas berbasis hasil penelitian.',
      'Monograf berfokus pada satu topik spesifik yang merupakan hasil penelitian mendalam seorang penulis atau tim kecil. Memilih format yang tepat sejak awal akan mempermudah proses penerbitan dan pemanfaatannya.',
    ],
  },
  {
    id: 'post-3',
    title: 'Pentingnya ISBN dan Metadata Buku untuk Sitasi Karya Ilmiah',
    slug: 'pentingnya-isbn-dan-metadata-buku-untuk-sitasi',
    category: 'Penerbitan',
    excerpt:
      'Mengapa kelengkapan ISBN, halaman hak cipta, dan metadata digital menentukan keterlacakan buku akademik di mesin pencari ilmiah.',
    publishedAt: '2024-12-18',
    bodyParagraphs: [
      'ISBN (International Standard Book Number) bukan sekadar deretan angka di sampul belakang. Nomor ini adalah identitas unik global yang menghubungkan buku Anda dengan katalog perpustakaan, toko buku, dan basis data sitasi.',
      'Selain ISBN, kelengkapan metadata seperti nama penulis konsisten, tahun terbit, sinopsis, kata kunci bidang ilmu, serta tautan pratinjau digital membantu akademisi lain menemukan dan mengutip karya Anda dengan akurat.',
    ],
  },
]

function mapPayloadBook(doc: Record<string, unknown>): BookItem {
  const coverObj = doc.coverImage as { url?: string } | null | undefined
  return {
    id: String(doc.id ?? doc.externalId ?? doc.slug),
    externalId: typeof doc.externalId === 'number' ? doc.externalId : null,
    title: String(doc.title ?? ''),
    slug: String(doc.slug ?? ''),
    author: String(doc.author ?? ''),
    publishedYear: typeof doc.publishedYear === 'number' ? doc.publishedYear : 2025,
    isbn: String(doc.isbn ?? 'Dalam Proses'),
    genre: String(doc.genre ?? 'Umum'),
    synopsis: String(doc.synopsis ?? ''),
    coverUrl: coverObj?.url || String(doc.coverUrl ?? ''),
    previewPdfUrl: doc.previewPdfUrl ? String(doc.previewPdfUrl) : undefined,
    pageCount: typeof doc.pageCount === 'number' ? doc.pageCount : null,
    dimensions: doc.dimensions ? String(doc.dimensions) : 'B5',
    price: typeof doc.price === 'number' ? doc.price : 0,
    stock: typeof doc.stock === 'number' ? doc.stock : null,
    status: String(doc.status ?? 'Tersedia'),
    featured: Boolean(doc.featured ?? true),
  }
}

export async function getBooks(): Promise<BookItem[]> {
  if (process.env.DATABASE_URI) {
    try {
      const payload = await getPayload({ config })
      const res = await payload.find({
        collection: 'books',
        limit: 100,
        sort: 'externalId',
      })
      if (res.docs.length > 0) {
        return res.docs.map((d) => mapPayloadBook(d as unknown as Record<string, unknown>))
      }
    } catch {
      // Fallback to seed JSON when database is not yet initialized
    }
  }
  return booksSeed.map((b, idx) => ({
    ...b,
    id: b.externalId ?? idx + 1,
    featured: idx < 4,
  }))
}

export async function getBookBySlug(slug: string): Promise<BookItem | null> {
  if (process.env.DATABASE_URI) {
    try {
      const payload = await getPayload({ config })
      const res = await payload.find({
        collection: 'books',
        where: { slug: { equals: slug } },
        limit: 1,
      })
      if (res.docs.length > 0) {
        return mapPayloadBook(res.docs[0] as unknown as Record<string, unknown>)
      }
    } catch {
      // Fallback below
    }
  }
  const found = booksSeed.find((b) => b.slug === slug)
  if (!found) return null
  return {
    ...found,
    id: found.externalId ?? found.slug,
    featured: true,
  }
}

interface LexicalNode {
  type?: string
  tag?: string
  text?: string
  format?: number
  fields?: { url?: string }
  children?: LexicalNode[]
}

function extractText(nodes?: LexicalNode[]): string {
  if (!Array.isArray(nodes)) return ''
  return nodes
    .map((n) => (typeof n.text === 'string' ? n.text : extractText(n.children)))
    .join('')
}

function extractSegments(nodes?: LexicalNode[], inheritedHref?: string): PostInlineSegment[] {
  if (!Array.isArray(nodes)) return []
  const segments: PostInlineSegment[] = []
  for (const node of nodes) {
    if (node.type === 'link' && node.fields?.url) {
      segments.push(...extractSegments(node.children, node.fields.url))
      continue
    }
    if (typeof node.text === 'string' && node.text.length > 0) {
      const isBold = typeof node.format === 'number' && (node.format & 1) === 1
      segments.push({
        text: node.text,
        ...(isBold ? { bold: true } : {}),
        ...(inheritedHref ? { href: inheritedHref } : {}),
      })
      continue
    }
    if (Array.isArray(node.children)) {
      segments.push(...extractSegments(node.children, inheritedHref))
    }
  }
  return segments
}

function extractLexicalBlocks(content: unknown): PostBlock[] {
  const root = (content as { root?: { children?: LexicalNode[] } })?.root
  if (!Array.isArray(root?.children)) return []

  const blocks: PostBlock[] = []
  for (const node of root.children) {
    if (node.type === 'heading' && (node.tag === 'h2' || node.tag === 'h3')) {
      const text = extractText(node.children).trim()
      if (text) blocks.push({ type: node.tag, text })
    } else if (node.type === 'list' && Array.isArray(node.children)) {
      const items: string[] = []
      const itemSegments: PostInlineSegment[][] = []
      for (const li of node.children) {
        const text = extractText(li.children).trim()
        if (!text) continue
        items.push(text)
        itemSegments.push(extractSegments(li.children))
      }
      if (items.length > 0) blocks.push({ type: 'ul', items, itemSegments })
    } else if (node.type === 'paragraph') {
      const segments = extractSegments(node.children)
      const text = extractText(node.children).trim()
      if (!text) continue
      const linkNode = node.children?.find((c) => c.type === 'link' && c.fields?.url)
      if (linkNode?.fields?.url && segments.length === 1) {
        blocks.push({
          type: 'p',
          text,
          segments,
          link: {
            label: extractText(linkNode.children).trim() || linkNode.fields.url,
            href: linkNode.fields.url,
          },
        })
      } else {
        blocks.push({ type: 'p', text, segments })
      }
    }
  }
  return blocks
}

export async function getPosts(): Promise<PostItem[]> {
  if (process.env.DATABASE_URI) {
    try {
      const payload = await getPayload({ config })
      const res = await payload.find({
        collection: 'posts',
        limit: 200,
        sort: '-publishedAt',
      })
      if (res.docs.length > 0) {
        return res.docs.map((doc) => {
          const blocks = extractLexicalBlocks(doc.content)
          return {
            id: String(doc.id),
            title: String(doc.title ?? ''),
            slug: String(doc.slug ?? ''),
            category: String(doc.category ?? 'Penerbitan'),
            excerpt: String(doc.excerpt ?? ''),
            publishedAt: doc.publishedAt ? String(doc.publishedAt).slice(0, 10) : '',
            blocks,
            bodyParagraphs: blocks
              .filter((b) => b.type === 'p' && b.text)
              .map((b) => b.text as string),
          }
        })
      }
    } catch {
      // Fallback below
    }
  }
  return SEED_POSTS
}

export async function getPostBySlug(slug: string): Promise<PostItem | null> {
  const posts = await getPosts()
  return posts.find((p) => p.slug === slug) ?? null
}
