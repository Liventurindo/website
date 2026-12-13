import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { SITE_INFO } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Tentang Kami — Liventur Indo',
  description: 'Profil penerbit buku akademik independen Liventur Indo.',
}

const WORKFLOW = [
  { step: '01', title: 'Pengiriman Naskah', desc: 'Penulis mengirimkan draf naskah buku ajar, monograf, atau referensi ilmiah.' },
  { step: '02', title: 'Review & Penyuntingan', desc: 'Tim editorial melakukan pemeriksaan kelayakan, tata bahasa, dan penyuntingan.' },
  { step: '03', title: 'Layout, Desain & ISBN', desc: 'Penataan halaman standar akademik, desain sampul, serta pengurusan ISBN resmi.' },
  { step: '04', title: 'Cetak & Publikasi', desc: 'Buku dicetak dan dipublikasikan ke katalog resmi serta platform digital.' },
]

export default function TentangKamiPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
          Profil Perusahaan
        </span>
        <h1 className="mt-1 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
          Tentang {SITE_INFO.name}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          <strong>Liventur Indo</strong> adalah perusahaan penerbitan nasional di Indonesia yang
          berfokus secara profesional pada penerbitan buku-buku akademik independen, media
          elektronik, dan pendampingan jurnal ilmiah.
        </p>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Kami berkomitmen menjadi mitra tepercaya bagi dosen, peneliti, mahasiswa, dan institusi
          perguruan tinggi untuk menghadirkan karya ilmiah yang terstandar, mudah diakses, dan
          berdampak luas bagi perkembangan ilmu pengetahuan.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h2 className="font-serif text-2xl font-bold text-slate-900">Visi</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Menjadi penerbit buku akademik terkemuka di Indonesia yang mendorong lahirnya
            literatur ilmiah berkualitas, inovatif, dan berdaya saing nasional maupun global.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h2 className="font-serif text-2xl font-bold text-slate-900">Misi</h2>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-600 sm:text-base">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0f2942]" />
              <span>Menyediakan layanan penerbitan buku akademik ber-ISBN yang profesional dan transparan.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0f2942]" />
              <span>Mendukung digitalisasi bahan ajar melalui media elektronik dan jurnal ilmiah.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0f2942]" />
              <span>Mendampingi penulis dari tahap penyusunan naskah hingga distribusi karya.</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-14">
        <h2 className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
          Alur Penerbitan Naskah
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW.map((item) => (
            <div key={item.step} className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className="font-serif text-3xl font-bold text-amber-600">{item.step}</span>
              <h3 className="mt-3 text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0f2942] p-8 text-white">
        <div>
          <h3 className="font-serif text-2xl font-bold">Ingin Menerbitkan Buku Anda?</h3>
          <p className="mt-1 text-sm text-slate-200">
            Hubungi tim editorial kami untuk konsultasi gratis mengenai naskah Anda.
          </p>
        </div>
        <Link
          href="/kontak"
          className="rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-[#0b1f33] hover:bg-amber-300"
        >
          Konsultasi Sekarang
        </Link>
      </div>
    </div>
  )
}
