import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, FileCheck2, MessageCircle } from 'lucide-react'
import { SITE_INFO } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Layanan Publikasi Jurnal ISSN, SINTA & Scopus — Liventur Indo',
  description:
    'Pendampingan publikasi artikel ilmiah ke jurnal nasional ber-ISSN, SINTA 1–6, hingga jurnal internasional bereputasi, lengkap dengan cek plagiasi dan manajemen OJS.',
  alternates: { canonical: '/layanan-jurnal' },
}

const JOURNAL_TIERS = [
  {
    name: 'Jurnal Nasional Ber-ISSN',
    badge: 'Cepat & Terarah',
    desc: 'Cocok untuk mahasiswa, guru, dan peneliti pemula yang membutuhkan publikasi ilmiah ber-ISSN resmi sesuai rumpun ilmu.',
    features: [
      'Pemetaan jurnal ber-ISSN aktif sesuai scope naskah',
      'Penyesuaian template dan gaya selingkung jurnal',
      'Pendampingan komunikasi dengan editor hingga terbit',
      'Cek kesamaan (similarity) awal sebelum submit',
    ],
    waMsg: 'Halo Liventur Indo, saya ingin konsultasi publikasi Jurnal Nasional Ber-ISSN.',
  },
  {
    name: 'Jurnal Terakreditasi SINTA 1–6',
    badge: 'Paling Diminati',
    highlight: true,
    desc: 'Ditujukan untuk kebutuhan BKD, kenaikan pangkat dosen, syarat kelulusan pascasarjana, dan luaran penelitian hibah.',
    features: [
      'Rekomendasi target SINTA 1–6 sesuai bidang & tenggat',
      'Review substansi, metode, dan kelengkapan referensi',
      'Formatting template OJS & pendampingan revisi reviewer',
      'Monitoring status hingga terbit LoA dan tautan publikasi',
    ],
    waMsg: 'Halo Liventur Indo, saya ingin konsultasi publikasi Jurnal Terakreditasi SINTA.',
  },
  {
    name: 'Jurnal Internasional / Scopus',
    badge: 'Reputasi Global',
    desc: 'Asistensi naskah untuk dosen, peneliti, dan doktoral yang menargetkan jurnal internasional bereputasi terindeks Scopus/WoS.',
    features: [
      'Seleksi jurnal bereputasi & verifikasi status indeks aktif',
      'Academic proofreading & penyuntingan bahasa Inggris',
      'Pendampingan penyusunan cover letter & response to reviewer',
      'Skema pembayaran bertahap transparan hingga LoA',
    ],
    waMsg: 'Halo Liventur Indo, saya ingin konsultasi publikasi Jurnal Internasional / Scopus.',
  },
]

const ADDON_SERVICES = [
  'Cek plagiasi / similarity report & arahan perbaikan',
  'Proofreading akademik & perapihan tata bahasa Indonesia / Inggris',
  'Terjemahan akademik (abstrak atau full paper)',
  'Penyesuaian referensi (Mendeley / Zotero / APA / IEEE / Chicago)',
  'Konversi skripsi, tesis, atau laporan riset menjadi artikel jurnal',
  'Setup & pendampingan pengelolaan OJS/DOI bagi institusi kampus',
]

const FLOW = [
  { step: '01', title: 'Kirim Naskah & Target', desc: 'Sampaikan draf artikel, bidang ilmu, dan target jurnal (ISSN / SINTA / Scopus) beserta tenggat waktu.' },
  { step: '02', title: 'Pemeriksaan Awal', desc: 'Tim memeriksa kesesuaian scope, kelengkapan format, serta menyusun rekomendasi jurnal dan penawaran tertulis.' },
  { step: '03', title: 'DP 50% & Pendampingan', desc: 'Setelah kesepakatan, pembayaran awal 50% dilakukan dan naskah mulai diproses editing, template, serta submit.' },
  { step: '04', title: 'LoA Terbit & Pelunasan', desc: 'Pelunasan 50% dilakukan setelah Letter of Acceptance (LoA) resmi terbit dari pengelola jurnal tujuan.' },
]

const FAQ_ITEMS = [
  {
    q: 'Bagaimana skema pembayaran layanan publikasi jurnal?',
    a: 'Skema pembayaran dilakukan bertahap: uang muka (DP) sebesar 50% saat layanan dan target jurnal disepakati secara tertulis, lalu pelunasan 50% setelah Letter of Acceptance (LoA) terbit.',
  },
  {
    q: 'Apakah Liventur Indo menjamin naskah pasti diterima di jurnal?',
    a: 'Keputusan akhir penerimaan tetap berada di tangan editor dan mitra bestari (reviewer) jurnal tujuan. Kami mendampingi peningkatan kualitas naskah, kesesuaian scope, dan proses revisi agar peluang diterima jauh lebih tinggi.',
  },
  {
    q: 'Dokumen apa yang perlu disiapkan saat konsultasi awal?',
    a: 'Cukup siapkan draf naskah (format Word/DOCX), judul dan abstrak, target indeksasi (ISSN/SINTA/Scopus), serta informasi tenggat waktu yang dibutuhkan.',
  },
]

export default function LayananJurnalPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Layanan Publikasi Jurnal Ilmiah',
        provider: { '@type': 'Organization', name: SITE_INFO.name, url: 'https://www.liventurindo.net' },
        areaServed: 'ID',
        description: 'Pendampingan publikasi artikel ilmiah ke jurnal ber-ISSN, SINTA 1–6, dan internasional bereputasi.',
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
            Layanan Jurnal Ilmiah
          </span>
          <h1 className="mt-4 max-w-3xl font-serif text-2xl font-bold leading-[1.2] sm:text-3xl md:text-4xl">
            Terbitkan Artikel di Jurnal ISSN, SINTA, atau Scopus Tanpa Bingung Proses Submit
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            Bawa draf penelitian Anda untuk kebutuhan BKD, kenaikan pangkat dosen, atau syarat kelulusan. Tim kami membantu memetakan jurnal yang sesuai scope, merapikan template OJS, dan mendampingi revisi reviewer hingga LoA terbit.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`${SITE_INFO.whatsappUrl}?text=${encodeURIComponent('Halo Liventur Indo, saya ingin cek kesesuaian draf artikel saya dengan target jurnal.')}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-[#0b1f33] hover:bg-amber-300"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Cek Kesesuaian Naskah Gratis
            </a>
            <a
              href="#jalur-publikasi"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/15"
            >
              Bandingkan 3 Jalur Publikasi
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <ul className="mt-8 grid gap-3 border-t border-white/15 pt-6 text-xs text-slate-200 sm:grid-cols-3 sm:text-sm">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              DP 50% di awal, pelunasan setelah LoA terbit
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              Rekomendasi jurnal aktif &amp; sesuai bidang
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              Penawaran tertulis sebelum pembayaran
            </li>
          </ul>
        </div>
      </section>

      {/* Jalur Publikasi */}
      <section id="jalur-publikasi" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Pilihan Target Indeksasi
          </span>
          <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
            3 Jalur Layanan Publikasi Jurnal
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Biaya disesuaikan secara tertulis berdasarkan target indeksasi, kondisi naskah, dan rumpun ilmu agar tidak ada biaya tersembunyi.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {JOURNAL_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col rounded-2xl border p-6 shadow-sm ${
                tier.highlight
                  ? 'border-[#0f2942] bg-[#0f2942] text-white'
                  : 'border-slate-200 bg-white text-slate-900'
              }`}
            >
              <span
                className={`w-fit rounded-full px-3 py-1 text-[11px] font-semibold ${
                  tier.highlight
                    ? 'bg-amber-400 text-[#0b1f33]'
                    : 'bg-amber-50 text-amber-900'
                }`}
              >
                {tier.badge}
              </span>
              <h3 className="mt-4 font-serif text-2xl font-bold">{tier.name}</h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  tier.highlight ? 'text-slate-200' : 'text-slate-600'
                }`}
              >
                {tier.desc}
              </p>

              <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        tier.highlight ? 'text-amber-300' : 'text-[#0f2942]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className={tier.highlight ? 'text-slate-100' : 'text-slate-700'}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={`${SITE_INFO.whatsappUrl}?text=${encodeURIComponent(tier.waMsg)}`}
                target="_blank"
                rel="noreferrer"
                className={`mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                  tier.highlight
                    ? 'bg-amber-400 text-[#0b1f33] hover:bg-amber-300'
                    : 'bg-[#0f2942] text-white hover:bg-[#183d61]'
                }`}
              >
                Konsultasi Jalur Ini
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Alur & Pembayaran (dipindah ke atas agar pemecah keraguan DP 50% terlihat lebih awal) */}
      <section className="border-y border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Jelas Sejak Awal
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
              Alur Kerja &amp; Skema Pembayaran DP 50%
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Anda tidak membayar penuh di muka. Sisa biaya baru dilunasi setelah Letter of Acceptance (LoA) resmi terbit dari pengelola jurnal.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FLOW.map((item) => (
              <div key={item.step} className="rounded-2xl border border-slate-200 bg-[#faf9f6] p-6">
                <span className="font-serif text-3xl font-bold text-amber-600">{item.step}</span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dukungan Teknis */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Layanan Pendukung
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
              Naskah Belum Siap Submit? Kami Rapikan Tahap demi Tahap
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Pilih bantuan teknis yang benar-benar Anda butuhkan saja agar anggaran penelitian tetap efisien.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {ADDON_SERVICES.map((svc) => (
              <li
                key={svc}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm"
              >
                <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0f2942]" aria-hidden="true" />
                <span>{svc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        <h2 className="mb-6 text-center font-serif text-3xl font-bold text-slate-900">
          Pertanyaan Umum Layanan Jurnal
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

        <div className="mt-10 text-center">
          <Link
            href="/kontak"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0f2942] px-6 py-3 text-sm font-semibold text-white hover:bg-[#183d61]"
          >
            Kirim Draf Naskah via Form Kontak
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
