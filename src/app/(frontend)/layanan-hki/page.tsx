import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, FileText, ShieldCheck } from 'lucide-react'
import { HkiCalculator } from '@/components/HkiCalculator'
import { SITE_INFO } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Layanan Pengurusan HKI (Hak Cipta, Merek, Paten) & Kalkulator Biaya — Liventur Indo',
  description:
    'Jasa pendampingan pendaftaran HKI resmi DJKI untuk Hak Cipta buku, program komputer, merek dagang, desain industri, dan paten lengkap dengan kalkulator estimasi biaya.',
  alternates: { canonical: '/layanan-hki' },
}

const HKI_CATEGORIES = [
  {
    title: 'Hak Cipta (Buku & Karya Ilmiah)',
    desc: 'Perlindungan hukum untuk buku ajar, monograf, referensi, modul, skripsi, tesis, disertasi, video, hingga karya seni.',
    points: ['Estimasi PNBP + jasa mulai Rp450.000', 'Penerbitan e-Sertifikat DJKI digital', 'Mendukung pelaporan BKD & portofolio dosen'],
  },
  {
    title: 'Merek Dagang & Jasa',
    desc: 'Perlindungan nama brand, logo, dan identitas usaha per kelas barang/jasa dengan prinsip first-to-file.',
    points: ['Opsional penelusuran awal kesamaan di DJKI', 'Pengelompokan kelas sesuai produk usaha', 'Monitoring proses pengumuman & substantif'],
  },
  {
    title: 'Hak Cipta Program Komputer',
    desc: 'Pencatatan resmi kode sumber (source code), aplikasi web/mobile, dan dokumentasi perangkat lunak hasil riset atau produk.',
    points: ['Pendampingan deskripsi & cuplikan program', 'Cocok untuk luaran hibah kampus & startup', 'e-Sertifikat pencatatan ciptaan resmi DJKI'],
  },
  {
    title: 'Desain Industri & Paten',
    desc: 'Perlindungan desain produk maupun invensi teknologi baru (Paten Sederhana & Paten Biasa) dengan pendampingan dokumen klaim.',
    points: ['Klasifikasi awal jenis perlindungan', 'Koordinasi drafting spesifikasi teknis', 'Pemantauan tahapan pemeriksaan DJKI'],
  },
]

const DOCS = [
  'Salinan KTP pemohon / pencipta (dan NPWP bila atas nama badan usaha)',
  'File ciptaan (PDF buku/naskah, logo merek PNG/JPG, atau cuplikan source code)',
  'Surat pernyataan keaslian & kepemilikan karya bermaterai',
  'Surat pengalihan hak (bila pemegang hak berbeda dari pencipta)',
  'Surat keterangan UMK / surat tugas institusi (bila menggunakan tarif khusus UMK/kampus)',
]

const FAQ_ITEMS = [
  {
    q: 'Apa perbedaan tarif PNBP DJKI dengan biaya jasa pendampingan?',
    a: 'PNBP (Penerimaan Negara Bukan Pajak) adalah tarif resmi yang disetor ke negara melalui sistem DJKI Kemenkumham RI. Biaya jasa pendampingan mencakup pemeriksaan berkas, penginputan data, pemantauan status, hingga e-Sertifikat diterima.',
  },
  {
    q: 'Mengapa pendaftaran merek perlu penelusuran awal?',
    a: 'Sistem pendaftaran merek di Indonesia menganut asas first-to-file (siapa cepat mendaftar lebih dulu). Penelusuran awal membantu mengurangi risiko penolakan karena kemiripan dengan merek yang sudah terdaftar.',
  },
  {
    q: 'Apakah kalkulator estimasi harga HKI sudah merupakan tagihan akhir?',
    a: 'Belum. Kalkulator memberikan simulasi awal yang memisahkan perkiraan PNBP dan jasa pendampingan. Nilai akhir dikonfirmasi tertulis sesuai jenis karya, jumlah kelas/karya, dan tarif PNBP DJKI yang berlaku saat pengajuan.',
  },
]

export default function LayananHkiPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Layanan Pengurusan HKI (Hak Cipta, Merek, Paten)',
        provider: { '@type': 'Organization', name: SITE_INFO.name, url: 'https://www.liventurindo.net' },
        areaServed: 'ID',
        description: 'Pendampingan pendaftaran Hak Cipta, Merek, Desain Industri, dan Paten resmi DJKI.',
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
            Perlindungan Kekayaan Intelektual
          </span>
          <h1 className="mt-4 max-w-3xl font-serif text-2xl font-bold leading-[1.2] sm:text-3xl md:text-4xl">
            Amankan Hak Cipta, Merek, dan Paten Sebelum Karya Anda Dipakai Pihak Lain
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            Catatkan buku, modul ajar, aplikasi, merek usaha, hingga invensi Anda ke sistem resmi DJKI. Hitung perkiraan PNBP negara dan biaya jasa pendampingan langsung di kalkulator di bawah ini — tanpa perlu menebak biaya.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#kalkulator-hki"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-[#0b1f33] hover:bg-amber-300"
            >
              Hitung Biaya HKI Saya
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/layanan-paket-penerbitan"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/15"
            >
              Hemat lewat Paket Buku + HKI
            </Link>
          </div>
          <ul className="mt-8 grid gap-3 border-t border-white/15 pt-6 text-xs text-slate-200 sm:grid-cols-3 sm:text-sm">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              Tarif PNBP DJKI dipisah jelas dari jasa
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              Asas first-to-file: opsi cek awal merek
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              e-Sertifikat resmi DJKI Kemenkumham RI
            </li>
          </ul>
        </div>
      </section>

      {/* Kalkulator Estimasi */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="mb-6 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Simulasi Instan
          </span>
          <h2 className="mt-1 font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
            Tahu Kisaran Biaya HKI dalam 30 Detik
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Pilih jenis karya dan kategori pemohon (UMK/Kampus/Dosen atau Umum/Perusahaan). Hasil simulasi bisa langsung Anda kirim ke WhatsApp tim kami untuk konfirmasi berkas.
          </p>
        </div>
        <HkiCalculator />
      </section>

      {/* Jenis HKI */}
      <section className="border-y border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Cakupan Perlindungan
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
              Jenis HKI yang Kami Dampingi
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {HKI_CATEGORIES.map((cat) => (
              <div
                key={cat.title}
                className="rounded-2xl border border-slate-200 bg-[#faf9f6] p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0f2942] text-amber-300">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{cat.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{cat.desc}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {cat.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0f2942]" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checklist Dokumen */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-16">
        <h2 className="font-serif text-3xl font-bold text-slate-900">
          Checklist Dokumen Umum
        </h2>
        <ul className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          {DOCS.map((doc) => (
            <li key={doc} className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
              <FileText className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
              <span>{doc}</span>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 mb-6 text-center font-serif text-3xl font-bold text-slate-900">
          Pertanyaan Umum HKI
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
      </section>
    </div>
  )
}
