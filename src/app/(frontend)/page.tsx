import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Award,
  BookOpen,
  BookOpenCheck,
  Calendar,
  FileText,
  Headphones,
  Layers,
  Package,
  ShieldCheck,
} from 'lucide-react'
import { BookCard } from '@/components/BookCard'
import { PUBLISHING_SERVICES } from '@/data/publishing-services'
import { getBooks, getPosts, SITE_INFO } from '@/lib/data'

export const revalidate = 60

const FAQ_ITEMS = [
  {
    q: 'Layanan apa saja yang tersedia di Penerbit Liventur Indo?',
    a: 'Liventur Indo melayani penerbitan buku akademik ber-ISBN (buku ajar, monograf, referensi, dan prosiding), percetakan buku, konversi KTI, pendampingan jurnal ilmiah (ISSN/SINTA/Scopus), serta pengurusan HKI resmi DJKI.',
  },
  {
    q: 'Apakah buku yang diterbitkan di Liventur Indo mendapatkan ISBN resmi?',
    a: 'Ya, setiap naskah buku yang lolos proses penyuntingan diuruskan ISBN resmi dari Perpustakaan Nasional Republik Indonesia beserta tata letak dan desain sampul standar akademik.',
  },
  {
    q: 'Apakah hak cipta buku tetap milik penulis?',
    a: 'Ya. Hak cipta sepenuhnya tetap milik penulis; penerbit memperoleh hak menerbitkan dan memasarkan sesuai perjanjian penerbitan tertulis.',
  },
  {
    q: 'Di mana lokasi kantor dan jam operasional Liventur Indo?',
    a: 'Kantor Liventur Indo beralamat di Jl. Cagak Cigentur - Paseh, Kabupaten Bandung, Jawa Barat, buka Senin–Jumat (08:00–17:00) dan Sabtu (09:00–15:00).',
  },
]

const CORE_SERVICES = [
  {
    href: '/layanan-jurnal',
    icon: FileText,
    badge: 'ISSN · SINTA · Scopus',
    title: 'Layanan Jurnal',
    desc: 'Pendampingan publikasi artikel ilmiah ke jurnal ber-ISSN, SINTA 1–6, hingga Scopus dengan skema DP 50% dan pelunasan setelah LoA.',
    cta: 'Lihat Layanan Jurnal',
  },
  {
    href: '/layanan-hki',
    icon: ShieldCheck,
    badge: 'Hak Cipta · Merek · Paten',
    title: 'Layanan HKI',
    desc: 'Pengurusan resmi DJKI untuk buku, software, merek, dan paten lengkap dengan kalkulator estimasi biaya transparan.',
    cta: 'Hitung Estimasi HKI',
  },
  {
    href: '/layanan-paket-penerbitan',
    icon: Package,
    badge: 'ISBN · Layout · Cetak',
    title: 'Layanan Paket Penerbitan',
    desc: 'Paket lengkap dari editing, desain sampul, tata letak, pengurusan ISBN, HKI, hingga cetak bukti sesuai kebutuhan penulis.',
    cta: 'Lihat Paket Penerbitan',
  },
]

const PUBLISH_FLOW = [
  { step: '01', title: 'Konsultasi & Kirim Naskah', desc: 'Kirim draf atau spesifikasi layanan yang dibutuhkan untuk mendapat penawaran tertulis.' },
  { step: '02', title: 'Editing, Layout & Sampul', desc: 'Tim editorial menyunting naskah, menata halaman, dan merancang sampul siap cetak.' },
  { step: '03', title: 'Pengurusan ISBN / HKI', desc: 'Proses administrasi ISBN Perpusnas, HKI DJKI, atau submit jurnal sesuai paket.' },
  { step: '04', title: 'Cetak & Publikasi', desc: 'Cetak bukti dikirim ke penulis dan buku tampil di katalog digital Liventur Indo.' },
]

const WHY_CHOOSE_US = [
  {
    icon: BookOpenCheck,
    title: 'Fokus Karya Akademik',
    desc: 'Berpengalaman menangani buku ajar, monograf, referensi, dan konversi KTI dosen maupun peneliti.',
  },
  {
    icon: Award,
    title: 'Standar Editorial Rapi',
    desc: 'Penyuntingan bahasa, tata letak A5/B5/UNESCO, dan desain sampul dikerjakan secara teliti.',
  },
  {
    icon: Headphones,
    title: 'Pendampingan Penuh',
    desc: 'Komunikasi langsung bersama tim dari konsultasi naskah, ISBN/HKI, hingga buku terbit.',
  },
  {
    icon: Layers,
    title: 'Satu Atap 7 Unit Usaha',
    desc: 'Bagian dari PT LIVEN TUR INDO yang mendukung penerbitan, riset, hukum, kebijakan, pengadaan, dan event.',
  },
]

export default async function HomePage() {
  const [allBooks, allPosts] = await Promise.all([getBooks(), getPosts()])
  const latestBooks = allBooks.slice(0, 4)
  const latestPosts = allPosts.slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'LocalBusiness'],
        name: SITE_INFO.name,
        url: 'https://www.liventurindo.net',
        logo: 'https://www.liventurindo.net/images/logo.png',
        description: SITE_INFO.heroSubtitle,
        email: SITE_INFO.email,
        telephone: '+6281221759136',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Jl. Cagak Cigentur - Paseh',
          addressLocality: 'Kabupaten Bandung',
          addressRegion: 'Jawa Barat',
          addressCountry: 'ID',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '08:00',
            closes: '17:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Saturday',
            opens: '09:00',
            closes: '15:00',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0b1f33] text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <Image
            src="/images/hero-library.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="animate-hero-ken-burns object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1f33]/95 via-[#0f2942]/75 to-[#0b1f33]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f33]/70 via-transparent to-[#0b1f33]/30" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 sm:pb-28 md:pt-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-amber-300/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
              Penerbit &amp; Percetakan Akademik · PT LIVEN TUR INDO
            </span>
            <h1 className="mt-5 font-serif text-2xl font-bold leading-[1.18] tracking-tight sm:text-3xl md:text-4xl">
              Terbitkan Buku Ber-ISBN, Jurnal &amp; HKI dalam Satu Tempat
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Mitra penerbitan akademik independen untuk dosen, peneliti, dan mahasiswa — mulai dari editing, tata letak, pengurusan ISBN/HKI, percetakan, hingga publikasi jurnal ilmiah.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
              <Link
                href="/layanan-paket-penerbitan"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-[#0b1f33] shadow-sm transition hover:bg-amber-300"
              >
                Lihat Paket Penerbitan
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/layanan-hki#kalkulator-hki"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Hitung Biaya HKI
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Layanan Utama tepat di bawah Hero */}
      <section
        aria-labelledby="layanan-utama-heading"
        className="relative z-10 mx-auto -mt-12 max-w-6xl px-4 pb-8 sm:px-6"
      >
        <h2 id="layanan-utama-heading" className="sr-only">
          Layanan Utama Liventur Indo
        </h2>
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {CORE_SERVICES.map((svc) => {
            const Icon = svc.icon
            return (
              <Link
                key={svc.href}
                href={svc.href}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition-all hover:-translate-y-1 hover:border-[#0f2942]/40 hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0f2942] text-amber-300 shadow-sm">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-900">
                    {svc.badge}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-[#0f2942]">
                  {svc.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{svc.desc}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f2942]">
                  {svc.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Grid Lengkap 11 Jasa Penerbitan & Percetakan */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Solusi Lengkap Penulis
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
              Layanan Penerbitan &amp; Percetakan
            </h2>
          </div>
          <Link
            href="/layanan-paket-penerbitan"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f2942] hover:text-amber-700"
          >
            Bandingkan Paket
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {PUBLISHING_SERVICES.map((item) => (
            <Link
              key={item.slug}
              href={item.href}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-[#0f2942]/35 hover:shadow-md sm:p-6"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-[#0f2942]">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-sm font-bold text-slate-900 group-hover:text-[#0f2942] sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {item.desc}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0f2942] sm:text-sm">
                {item.cta}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Alur Penerbitan 4 Langkah */}
      <section className="border-y border-slate-200/80 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Proses Terukur
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
              4 Langkah Mudah Menuju Buku Terbit
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {PUBLISH_FLOW.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-[#faf9f6] p-4 sm:p-6"
              >
                <span className="font-serif text-2xl font-bold text-amber-600 sm:text-3xl">
                  {item.step}
                </span>
                <h3 className="mt-2.5 text-sm font-bold text-slate-900 sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Buku Terbaru */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Koleksi Terkini
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">Buku Terbaru</h2>
          </div>
          <Link
            href="/katalog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f2942] hover:text-amber-700"
          >
            Lihat Semua {allBooks.length} Buku
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {latestBooks.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      </section>

      {/* Kenapa Memilih Kami */}
      <section className="border-y border-slate-200/80 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Keunggulan Penerbit
              </span>
              <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
                Kenapa Memilih Liventur Indo?
              </h2>
            </div>
            <Link
              href="/tentang-kami"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f2942] hover:text-amber-700"
            >
              Profil PT LIVEN TUR INDO
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-[#faf9f6] p-4 sm:p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-[#0f2942] sm:h-11 sm:w-11">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-slate-900 sm:mt-4 sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:mt-2 sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Artikel & Panduan Terbaru */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Panduan Penulis &amp; Akademisi
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
              Artikel Terbaru
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f2942] hover:text-amber-700"
          >
            Lihat Semua {allPosts.length} Artikel
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {latestPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-900">
                  {post.category}
                </span>
                <time dateTime={post.publishedAt} className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.publishedAt}
                </time>
              </div>
              <h3 className="mt-4 font-serif text-lg font-bold leading-snug text-slate-900 group-hover:text-[#0f2942]">
                {post.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">
                {post.excerpt}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f2942]">
                Baca Panduan
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ / AEO Section */}
      <section aria-labelledby="faq-heading" className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        <div className="mb-8 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Informasi Singkat
          </span>
          <h2 id="faq-heading" className="mt-1 font-serif text-3xl font-bold text-slate-900">
            Pertanyaan Umum Penerbitan
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-900 sm:text-base">
                <span>{item.q}</span>
                <span className="text-amber-700 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-[#0f2942] px-6 py-12 text-center text-white shadow-lg sm:px-12 sm:py-16">
          <h2 className="font-serif text-3xl font-bold sm:text-4xl">
            Siap Menerbitkan Karya Anda?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
            Konsultasikan naskah buku ajar, monograf, jurnal, atau pengurusan HKI Anda bersama tim Liventur Indo.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/kontak"
              className="inline-flex min-h-[44px] items-center rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-[#0b1f33] transition hover:bg-amber-300"
            >
              Konsultasi Sekarang
            </Link>
            <Link
              href="/katalog"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              Jelajahi Katalog
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
