import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Compass,
  Landmark,
  Scale,
  Search,
  ShoppingCart,
} from 'lucide-react'
import { SITE_INFO } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Tentang Kami — PT LIVEN TUR INDO (Liventurindo)',
  description:
    'Profil PT LIVEN TUR INDO (PT LTD), perusahaan multidisipliner berbasis di Kabupaten Bandung dengan 7 unit usaha: LivenPress, LivenResearch, LivenLegal, LivenPolicy, LivenProcure, LivenOutdoor, dan LivenEvent.',
  alternates: { canonical: '/tentang-kami' },
}

const CORE_VALUES = [
  { name: 'Life-Oriented', desc: 'Berorientasi pada kebermanfaatan.' },
  { name: 'Adventure Spirit', desc: 'Berani bereksplorasi dan berinovasi.' },
  { name: 'Integrity', desc: 'Menjunjung kejujuran dan tanggung jawab.' },
  { name: 'Innovation', desc: 'Mengembangkan gagasan dan solusi baru.' },
  { name: 'National Contribution', desc: 'Berkontribusi bagi Indonesia.' },
]

const MISSIONS = [
  'Menghasilkan karya penerbitan berkualitas dan layanan percetakan profesional.',
  'Menyediakan riset, survei, analisis, dan konsultansi hukum, politik, dan kebijakan publik yang kredibel.',
  'Menjadi mitra strategis pemerintah, lembaga, dan dunia usaha dalam pengadaan barang dan jasa serta pengembangan kelembagaan.',
  'Mengembangkan produk, perdagangan, penyewaan, dan pengelolaan wisata outdoor/camping secara profesional.',
  'Mendorong terselenggaranya kegiatan ilmiah, pelatihan, dan penguatan kapasitas sumber daya manusia.',
]

const BUSINESS_UNITS = [
  {
    name: 'LivenPress',
    sub: 'Publishing & Printing',
    icon: BookOpen,
    desc: 'Penerbitan buku, jurnal ilmiah, prosiding, e-book, layanan editorial, desain, tata letak, percetakan, dan finishing.',
    href: '/layanan-paket-penerbitan',
  },
  {
    name: 'LivenResearch',
    sub: 'Research, Survey & Analysis',
    icon: Search,
    desc: 'Penelitian sosial, hukum, politik, dan humaniora; survei opini publik; jajak pendapat politik; analisis data dan kajian kebijakan.',
  },
  {
    name: 'LivenLegal',
    sub: 'Legal & Regulatory Consulting',
    icon: Scale,
    desc: 'Konsultasi hukum, kajian regulasi, legal drafting, penyusunan naskah akademik, dan asistensi pembentukan peraturan (bukan advokasi litigasi).',
  },
  {
    name: 'LivenPolicy',
    sub: 'Public Policy & Governance',
    icon: Landmark,
    desc: 'Pengamatan dan analisis hukum tata negara, politik, demokrasi, pemerintahan, dan kebijakan publik; policy brief dan pemantauan regulasi.',
  },
  {
    name: 'LivenProcure',
    sub: 'Procurement & Supply',
    icon: ShoppingCart,
    desc: 'Konsultansi pengadaan barang/jasa serta penyediaan buku, jurnal, ATK, perlengkapan kantor, perlengkapan outdoor, dan kebutuhan umum.',
  },
  {
    name: 'LivenOutdoor',
    sub: 'Outdoor, Camping & Recreation',
    icon: Compass,
    desc: 'Produksi, perdagangan, dan penyewaan perlengkapan outdoor/camping serta pengembangan dan pengelolaan area berkemah sesuai perizinan.',
  },
  {
    name: 'LivenEvent',
    sub: 'Training, Event & MICE',
    icon: Calendar,
    desc: 'Penyelenggaraan seminar, konferensi, pameran, pelatihan, lokakarya, dan kegiatan pengembangan kapasitas.',
  },
]

const ADVANTAGES = [
  { title: 'Pengalaman & Kredibilitas', desc: 'Didukung tim profesional dan jejaring luas.' },
  { title: 'Layanan Terintegrasi', desc: 'Menyediakan solusi dari hulu ke hilir.' },
  { title: 'Tim Multidisipliner', desc: 'Keahlian hukum, politik, riset, manajemen, dan outdoor.' },
  { title: 'Berbasis Riset & Data', desc: 'Setiap layanan didukung data dan analisis.' },
  { title: 'Jaringan Kemitraan Luas', desc: 'Pemerintah, perguruan tinggi, lembaga, dan dunia usaha.' },
]

export default function TentangKamiPage() {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'PT LIVEN TUR INDO',
    alternateName: ['Liventurindo', 'Liventur Indo', 'PT LTD'],
    url: 'https://www.liventurindo.net',
    logo: 'https://www.liventurindo.net/images/logo.png',
    foundingDate: '2020-06-27',
    slogan: 'Live the Life, Explore the Adventure, Empower Indonesia',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jl. Cagak Cigentur - Paseh',
      addressLocality: 'Kabupaten Bandung',
      addressRegion: 'Jawa Barat',
      addressCountry: 'ID',
    },
    email: SITE_INFO.email,
    telephone: '+6281221759136',
  }

  return (
    <div className="bg-[#faf9f6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* Hero Profil */}
      <section className="bg-gradient-to-br from-[#0b1f33] via-[#0f2942] to-[#173b5c] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <span className="inline-flex rounded-full border border-amber-300/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
            Company Profile · PT LIVEN TUR INDO
          </span>
          <h1 className="mt-4 max-w-3xl font-serif text-2xl font-bold leading-[1.2] sm:text-3xl md:text-4xl">
            Hidupkan Gagasan, Jelajahi Peluang, Berdayakan Indonesia
          </h1>
          <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-amber-200 sm:text-sm">
            Live the Life, Explore the Adventure, Empower Indonesia
          </p>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
            <strong>PT LIVEN TUR INDO (LIVENTURINDO)</strong> adalah perusahaan nasional multidisipliner yang berdiri pada 27 Juni 2020 di Kabupaten Bandung, Jawa Barat. Kami bergerak di bidang penerbitan dan percetakan, penelitian dan survei, konsultansi hukum, pengamatan politik dan kebijakan publik, pengadaan barang dan jasa, perlengkapan outdoor, serta penyelenggaraan kegiatan akademik dan profesional.
          </p>
        </div>
      </section>

      {/* Filosofi */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Filosofi Perusahaan
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
              LIVE · ADVENTURE · INDONESIA
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Bagi LIVENTURINDO, setiap gagasan adalah awal perjalanan, setiap tantangan merupakan peluang untuk berkembang, dan setiap karya harus menghadirkan manfaat nyata bagi Indonesia.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-bold text-[#0f2942]">LIVE</h3>
              <p className="mt-2 text-sm text-slate-600">
                Keyakinan bahwa setiap kehidupan diisi kreativitas, produktivitas, dan kebermanfaatan.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-bold text-[#0f2942]">ADVENTURE</h3>
              <p className="mt-2 text-sm text-slate-600">
                Keberanian untuk terus bereksplorasi, berinovasi, dan menemukan peluang di tengah perubahan.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-bold text-[#0f2942]">INDONESIA</h3>
              <p className="mt-2 text-sm text-slate-600">
                Landasan identitas, orientasi, dan pengabdian dalam memberi kontribusi bagi masyarakat dan bangsa.
              </p>
            </div>
          </div>
        </div>

        {/* Visi & Misi */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-slate-900">Visi</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              Menjadi perusahaan multidisipliner terkemuka dalam penerbitan, riset, konsultansi, pengadaan, dan pengembangan kegiatan outdoor yang berkontribusi pada penguatan hukum, demokrasi, dan kebijakan publik di Indonesia.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-slate-900">Misi</h2>
            <ol className="mt-3 space-y-2.5 text-sm text-slate-700 sm:text-base">
              {MISSIONS.map((m, idx) => (
                <li key={m} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0f2942] text-[11px] font-bold text-amber-300">
                    {idx + 1}
                  </span>
                  <span>{m}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Lima Nilai Dasar */}
      <section className="border-y border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Prinsip Kerja
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
              Lima Nilai Dasar Perusahaan
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map((val) => (
              <div
                key={val.name}
                className="rounded-2xl border border-slate-200 bg-[#faf9f6] p-5"
              >
                <h3 className="text-sm font-bold text-[#0f2942]">{val.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7 Unit Usaha */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Struktur Kelompok Usaha
          </span>
          <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
            Tujuh Unit Usaha Terintegrasi
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Tujuh unit spesialis yang dikembangkan sebagai satu keluarga merek di bawah PT LIVEN TUR INDO.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BUSINESS_UNITS.map((unit) => {
            const Icon = unit.icon
            return (
              <div
                key={unit.name}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f2942] text-amber-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{unit.name}</h3>
                    <span className="block text-[11px] font-medium text-amber-700">
                      {unit.sub}
                    </span>
                  </div>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{unit.desc}</p>
                {unit.href && (
                  <Link
                    href={unit.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f2942] hover:text-amber-700"
                  >
                    Lihat Layanan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Identitas, Legalitas & Pengurus */}
      <section className="border-t border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-[#faf9f6] p-7 lg:col-span-7">
              <div className="flex items-center gap-2.5 text-[#0f2942]">
                <Building2 className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-bold text-slate-900">
                  Identitas &amp; Legalitas Badan Usaha
                </h2>
              </div>
              <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-slate-500">Nama Badan Usaha</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    PT LIVEN TUR INDO (PT LTD)
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Domisili</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    Kabupaten Bandung, Jawa Barat
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Pengesahan Kemenkumham RI</dt>
                  <dd className="mt-0.5 font-mono text-xs font-semibold text-slate-900">
                    AHU-0029695.AH.01.01.TAHUN 2020
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Akta &amp; Tanggal Pendirian</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    Nomor 119 · 27 Juni 2020
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Direktur</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">Eri Yuantara, S.H.</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Komisaris</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    Lutfi Fahrul Rizal, S.Sy., M.H.
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs text-slate-500">Notaris Pendirian</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    Teguh Adhipradana, S.H., M.Kn.
                  </dd>
                </div>
              </dl>
              <p className="mt-5 text-xs text-slate-500">
                Informasi legalitas berdasarkan dokumen pendirian perusahaan. Status NIB, KBLI aktif, dan izin sektoral dicocokkan dengan data OSS perusahaan.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#0f2942] p-7 text-white lg:col-span-5">
              <h2 className="font-serif text-2xl font-bold">Keunggulan Kami</h2>
              <ul className="mt-5 space-y-3.5 text-sm">
                {ADVANTAGES.map((adv) => (
                  <li key={adv.title} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                      aria-hidden="true"
                    />
                    <div>
                      <strong className="block text-white">{adv.title}</strong>
                      <span className="text-slate-300">{adv.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <Link
                href="/kontak"
                className="mt-7 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-[#0b1f33] hover:bg-amber-300"
              >
                Ajukan Kolaborasi
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
