import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpenCheck,
  FileText,
  Globe,
  Headphones,
  Layers,
  Package,
  ShieldCheck,
} from 'lucide-react'
import { BookCard } from '@/components/BookCard'
import { getBooks, SERVICES, SITE_INFO } from '@/lib/data'

export const revalidate = 60

const FAQ_ITEMS = [
  {
    q: 'Layanan apa saja yang tersedia di Penerbit Liventur Indo?',
    a: 'Liventur Indo melayani penerbitan buku akademik ber-ISBN (buku ajar, monograf, referensi, dan prosiding), konversi media elektronik (e-book EPUB/PDF), serta pendampingan pengelolaan jurnal ilmiah berbasis OJS.',
  },
  {
    q: 'Apakah buku yang diterbitkan di Liventur Indo mendapatkan ISBN resmi?',
    a: 'Ya, setiap naskah buku yang lolos proses penyuntingan diuruskan ISBN resmi dari Perpustakaan Nasional Republik Indonesia beserta tata letak dan desain sampul standar akademik.',
  },
  {
    q: 'Bagaimana cara memesan buku atau melihat pratinjau isi buku?',
    a: 'Anda dapat membuka halaman Katalog, memilih judul buku yang diinginkan, membaca sinopsis dan pratinjau PDF (bila tersedia), lalu menghubungi tim Liventur Indo melalui tombol WhatsApp atau halaman Kontak.',
  },
  {
    q: 'Di mana lokasi kantor dan jam operasional Liventur Indo?',
    a: 'Kantor Liventur Indo beralamat di Jl. Cagak Cigentur - Paseh, Kabupaten Bandung, Jawa Barat, buka Senin–Jumat (08:00–17:00) dan Sabtu (09:00–15:00).',
  },
]

const WHY_CHOOSE_US = [
  {
    icon: BookOpenCheck,
    title: 'Publikasi Penelitian',
    desc: 'Membantu dosen, peneliti, dan praktisi menyebarluaskan hasil riset menjadi buku referensi dan monograf ber-ISBN.',
  },
  {
    icon: Award,
    title: 'Inovasi dan Kualitas',
    desc: 'Proses penyuntingan bahasa, tata letak akademik, serta desain sampul dikerjakan secara teliti dan profesional.',
  },
  {
    icon: Headphones,
    title: 'Dukungan Berkelanjutan',
    desc: 'Pendampingan penuh mulai dari konsultasi naskah, pengurusan ISBN, hingga proses cetak dan distribusi.',
  },
  {
    icon: Layers,
    title: 'Fleksibilitas dalam Format',
    desc: 'Mendukung penerbitan cetak (B5, B6, A5), e-book digital, serta pengelolaan jurnal ilmiah berbasis OJS.',
  },
]

const CORE_SERVICES = [
  {
    href: '/layanan-jurnal',
    icon: FileText,
    badge: 'ISSN · SINTA · Scopus',
    title: 'Layanan Jurnal',
    desc: 'Pendampingan publikasi artikel ilmiah ke jurnal nasional ber-ISSN, SINTA 1–6, hingga jurnal internasional bereputasi serta manajemen OJS.',
    cta: 'Lihat Layanan Jurnal',
  },
  {
    href: '/layanan-hki',
    icon: ShieldCheck,
    badge: 'Hak Cipta · Merek · Paten',
    title: 'Layanan HKI',
    desc: 'Pengurusan resmi DJKI untuk buku, karya ilmiah, software, merek dagang, dan paten lengkap dengan kalkulator estimasi biaya transparan.',
    cta: 'Hitung Estimasi HKI',
  },
  {
    href: '/layanan-paket-penerbitan',
    icon: Package,
    badge: 'ISBN · Layout · Cetak',
    title: 'Layanan Paket Penerbitan',
    desc: 'Paket penerbitan lengkap dari editing, desain sampul, tata letak, pengurusan ISBN, hingga HKI dan cetak sesuai kebutuhan penulis.',
    cta: 'Lihat Paket Penerbitan',
  },
]

const SERVICE_ICONS = [BookMarked, Globe, FileText]

export default async function HomePage() {
  const allBooks = await getBooks()
  const latestBooks = allBooks.slice(0, 4)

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
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-amber-300/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
              Penerbit Buku Akademik Nasional
            </span>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              {SITE_INFO.heroTitle}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {SITE_INFO.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/katalog"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-[#0b1f33] shadow-sm transition hover:bg-amber-300"
              >
                Jelajahi Katalog
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tentang-kami"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Tentang Kami
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Layanan Utama tepat di bawah Hero */}
      <section
        aria-labelledby="layanan-utama-heading"
        className="relative z-10 mx-auto -mt-8 max-w-6xl px-4 pb-6 sm:-mt-10 sm:px-6"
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

      {/* Buku Terbaru */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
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
            Lihat Semua Buku
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {latestBooks.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      </section>

      {/* Layanan Kami */}
      <section className="border-y border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Solusi Publikasi
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">Layanan Kami</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Mendukung kebutuhan penerbitan karya ilmiah akademisi, dosen, dan institusi pendidikan tinggi di Indonesia.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SERVICES.map((svc, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length]
              return (
                <Link
                  key={svc.slug}
                  href={`/layanan/${svc.slug}`}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-[#faf9f6] p-7 transition hover:border-[#0f2942]/30 hover:bg-white hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0f2942] text-amber-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slate-900 group-hover:text-[#0f2942]">
                    {svc.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {svc.shortDesc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f2942]">
                    Pelajari Layanan <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Kenapa Memilih Kami */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Keunggulan Penerbit
          </span>
          <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
            Kenapa Memilih Kami?
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-[#0f2942] sm:h-11 sm:w-11">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900 sm:mt-4 sm:text-lg">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:mt-2 sm:text-sm">{item.desc}</p>
              </div>
            )
          })}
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
            Konsultasikan naskah buku ajar, monograf, atau referensi Anda bersama tim editorial Liventur Indo.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/kontak"
              className="rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-[#0b1f33] transition hover:bg-amber-300"
            >
              Hubungi Kami
            </Link>
            <Link
              href="/katalog"
              className="rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              Lihat Katalog
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
