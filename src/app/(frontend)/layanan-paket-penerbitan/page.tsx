import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen, CheckCircle2, MessageCircle } from 'lucide-react'
import { PUBLISHING_SERVICES } from '@/data/publishing-services'
import { SITE_INFO } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Layanan Paket Penerbitan Buku (ISBN, Layout, HKI, Cetak) — Liventur Indo',
  description:
    'Pilihan paket penerbitan buku akademik dan umum: Paket Digital (E-Book), Paket Penulis (ISBN), Paket Cendekia (ISBN + HKI), hingga Paket Institusi & Print on Demand.',
  alternates: { canonical: '/layanan-paket-penerbitan' },
}

const PACKAGES = [
  {
    name: 'Paket Digital (E-Book)',
    price: 'Mulai Rp550.000',
    note: 'Estimasi naskah s.d. 150 hlm B5',
    badge: 'Ramah Anggaran',
    features: [
      'Penyuntingan ringan & proofreading dasar',
      'Desain sampul profesional (1 konsep + 2 revisi)',
      'Tata letak (layout) siap edar digital',
      'File final PDF interaktif / EPUB',
      'Katalog & tautan pratinjau di website Liventur Indo',
    ],
    waMsg: 'Halo Liventur Indo, saya tertarik dengan Paket Digital (E-Book).',
  },
  {
    name: 'Paket Penulis (ISBN)',
    price: 'Mulai Rp650.000',
    note: 'Estimasi naskah s.d. 180 hlm A5/B5',
    badge: 'Siap Terbit',
    features: [
      'Pengurusan ISBN resmi Perpusnas RI (bila memenuhi syarat)',
      'Editing tata bahasa & proofreading standar akademik',
      'Desain sampul & tata letak profesional',
      'Cetak bukti terbit 2 eksemplar + kewajiban KCKR',
      'Hak cipta tetap milik penulis (royalti sesuai kesepakatan)',
    ],
    waMsg: 'Halo Liventur Indo, saya tertarik dengan Paket Penulis (ISBN).',
  },
  {
    name: 'Paket Cendekia (ISBN + HKI)',
    price: 'Mulai Rp1.150.000',
    note: 'Estimasi naskah s.d. 220 hlm A5/B5',
    badge: 'Paling Populer',
    highlight: true,
    features: [
      'Semua fasilitas Paket Penulis (ISBN)',
      'Pendampingan pencatatan Hak Cipta (HKI) resmi DJKI',
      'Cetak bukti terbit 5 eksemplar fisik (softcover laminasi)',
      'Cek kesamaan (similarity) naskah sebelum produksi',
      'Publikasi & promosi di katalog digital Liventur Indo',
    ],
    waMsg: 'Halo Liventur Indo, saya tertarik dengan Paket Cendekia (ISBN + HKI).',
  },
  {
    name: 'Paket Institusi / Pengadaan',
    price: 'Custom',
    note: 'Skala kampus, prodi, & lembaga',
    badge: 'Kolaborasi',
    features: [
      'Penerbitan buku ajar kolaboratif, monograf, & prosiding',
      'Opsi cetak massal atau Print on Demand (POD)',
      'Dukungan administrasi & pengadaan perpustakaan',
      'Penawaran teknis & jadwal produksi tertulis',
    ],
    waMsg: 'Halo Liventur Indo, saya ingin konsultasi Paket Institusi / Pengadaan Buku.',
  },
]

const COMPARISON = [
  { label: 'Desain Sampul & Tata Letak', digital: 'Ya', penulis: 'Ya', cendekia: 'Ya', institusi: 'Ya' },
  { label: 'Penyuntingan & Proofreading', digital: 'Ringan', penulis: 'Standar', cendekia: 'Standar + Cek Plagiasi', institusi: 'Menyesuaikan' },
  { label: 'Pengurusan ISBN Resmi', digital: 'Opsional', penulis: 'Ya', cendekia: 'Ya', institusi: 'Ya' },
  { label: 'Pendampingan HKI (DJKI)', digital: 'Opsional', penulis: 'Opsional', cendekia: 'Ya', institusi: 'Opsional' },
  { label: 'Eksemplar Cetak Bukti', digital: '—', penulis: '2 eks', cendekia: '5 eks', institusi: 'Sesuai Kontrak' },
  { label: 'Hak Cipta Milik Penulis', digital: '100%', penulis: '100%', cendekia: '100%', institusi: 'Sesuai MoU' },
]

const FAQ_ITEMS = [
  {
    q: 'Apakah harga paket sudah termasuk biaya cetak oplah tambahan?',
    a: 'Harga paket mencakup jasa editorial, layout, desain sampul, administrasi ISBN/HKI sesuai paket, dan eksemplar cetak bukti yang tertulis. Penambahan oplah cetak dihitung terpisah berdasarkan ukuran (A5/B5), jenis kertas, jumlah halaman, dan jumlah eksemplar.',
  },
  {
    q: 'Apakah hak cipta buku dialihkan ke penerbit?',
    a: 'Tidak. Hak cipta tetap sepenuhnya milik penulis. Penerbit hanya memperoleh hak menerbitkan dan memasarkan sesuai perjanjian penerbitan yang ditandatangani bersama.',
  },
  {
    q: 'Berapa lama proses penerbitan dari naskah masuk hingga terbit?',
    a: 'Rata-rata 3–6 minggu bergantung pada kesiapan naskah, kecepatan revisi penulis, dan antrean verifikasi ISBN/HKI.',
  },
]

export default function LayananPaketPenerbitanPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Layanan Paket Penerbitan Buku Akademik & Umum',
        provider: { '@type': 'Organization', name: SITE_INFO.name, url: 'https://www.liventurindo.net' },
        areaServed: 'ID',
        description: 'Paket penerbitan buku lengkap mulai dari E-Book, ISBN, hingga Paket Cendekia (ISBN + HKI).',
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((i) => ({
          '@type': 'Question',
          name: i.q,
          acceptedAnswer: { '@type': 'Answer', text: i.a },
        })),
      },
    ],
  }

  return (
    <div className="bg-[#faf9f6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0b1f33] via-[#0f2942] to-[#173b5c] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <span className="inline-flex rounded-full border border-amber-300/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
            Paket Penerbitan Buku
          </span>
          <h1 className="mt-4 max-w-3xl font-serif text-2xl font-bold leading-[1.2] sm:text-3xl md:text-4xl">
            Ubah Naskah Jadi Buku Ber-ISBN &amp; Siap Dilaporkan untuk BKD dalam 3–6 Minggu
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            Tidak perlu mengurus editor, desainer sampul, layout, ISBN, dan HKI secara terpisah. Pilih satu paket sesuai kebutuhan Anda, dengan rincian biaya dan fasilitas tertulis sebelum pengerjaan dimulai.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#pilihan-paket"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-[#0b1f33] hover:bg-amber-300"
            >
              Pilih Paket Sesuai Naskah
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/katalog"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/15"
            >
              Lihat Contoh Buku Terbit
            </Link>
          </div>
          <ul className="mt-8 grid gap-3 border-t border-white/15 pt-6 text-xs text-slate-200 sm:grid-cols-3 sm:text-sm">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              Hak cipta 100% tetap milik penulis
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              Cetak bukti &amp; kewajiban KCKR diurus
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              Cocok untuk buku ajar, monograf &amp; referensi
            </li>
          </ul>
        </div>
      </section>

      {/* 4 Kartu Paket */}
      <section id="pilihan-paket" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="mb-10 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Pilih Sesuai Tujuan
          </span>
          <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
            4 Paket Penerbitan Tanpa Biaya Tersembunyi
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Bandingkan cakupan editorial, ISBN, HKI, dan jumlah eksemplar cetak bukti di tiap paket. Untuk dosen dan peneliti yang butuh perlindungan hukum sekaligus buku cetak, <strong>Paket Cendekia</strong> adalah opsi paling lengkap.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`flex flex-col rounded-2xl border p-6 shadow-sm ${
                pkg.highlight
                  ? 'border-[#0f2942] bg-[#0f2942] text-white'
                  : 'border-slate-200 bg-white text-slate-900'
              }`}
            >
              <span
                className={`w-fit rounded-full px-3 py-1 text-[11px] font-semibold ${
                  pkg.highlight ? 'bg-amber-400 text-[#0b1f33]' : 'bg-amber-50 text-amber-900'
                }`}
              >
                {pkg.badge}
              </span>
              <h2 className="mt-4 font-serif text-xl font-bold">{pkg.name}</h2>
              <div className="mt-2 text-2xl font-bold">{pkg.price}</div>
              <p
                className={`mt-1 text-xs ${
                  pkg.highlight ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                {pkg.note}
              </p>

              <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                {pkg.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        pkg.highlight ? 'text-amber-300' : 'text-[#0f2942]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className={pkg.highlight ? 'text-slate-100' : 'text-slate-700'}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={`${SITE_INFO.whatsappUrl}?text=${encodeURIComponent(pkg.waMsg)}`}
                target="_blank"
                rel="noreferrer"
                className={`mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                  pkg.highlight
                    ? 'bg-amber-400 text-[#0b1f33] hover:bg-amber-300'
                    : 'bg-[#0f2942] text-white hover:bg-[#183d61]'
                }`}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Konsultasi Paket
              </a>
            </div>
          ))}
        </div>

        <p className="mt-5 text-center text-xs text-slate-500">
          *Harga merupakan estimasi paket awal dan akan dikonfirmasi tertulis sesuai jumlah halaman, ukuran kertas, serta spesifikasi cetak. Layanan penerbitan ISBN Perpusnas tidak memungut biaya pemerintah; biaya paket mencakup jasa editorial, desain, tata letak, administrasi, dan cetak bukti.
        </p>
      </section>

      {/* Tabel Perbandingan */}
      <section className="border-y border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-serif text-3xl font-bold text-slate-900">
            Perbandingan Fasilitas Paket
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-4 py-3.5 font-semibold">Fasilitas</th>
                  <th className="px-4 py-3.5 font-semibold">Digital</th>
                  <th className="px-4 py-3.5 font-semibold">Penulis</th>
                  <th className="px-4 py-3.5 font-semibold text-[#0f2942]">Cendekia</th>
                  <th className="px-4 py-3.5 font-semibold">Institusi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {COMPARISON.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="px-4 py-3 font-medium text-slate-900">
                      {row.label}
                    </th>
                    <td className="px-4 py-3 text-slate-600">{row.digital}</td>
                    <td className="px-4 py-3 text-slate-600">{row.penulis}</td>
                    <td className="px-4 py-3 font-semibold text-[#0f2942]">{row.cendekia}</td>
                    <td className="px-4 py-3 text-slate-600">{row.institusi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Daftar Lengkap 11 Jasa Penerbitan & Percetakan */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="mb-8 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Layanan Satuan &amp; Terintegrasi
          </span>
          <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
            Daftar Jasa Penerbitan &amp; Percetakan
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Butuh satu layanan spesifik saja seperti editing, layout, konversi KTI, atau cetak buku? Pilih layanan yang Anda perlukan di bawah ini.
          </p>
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

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-16">
        <h2 className="mb-6 text-center font-serif text-3xl font-bold text-slate-900">
          Pertanyaan Umum Paket Penerbitan
        </h2>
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

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/layanan-hki"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Buka Kalkulator Estimasi HKI
          </Link>
          <Link
            href="/kontak"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0f2942] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#183d61]"
          >
            Kirim Naskah Sekarang
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
