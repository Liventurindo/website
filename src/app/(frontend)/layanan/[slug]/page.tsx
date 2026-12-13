import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { SERVICES } from '@/lib/data'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const svc = SERVICES.find((s) => s.slug === slug)
  if (!svc) return { title: 'Layanan — Liventur Indo' }
  return {
    title: `${svc.title} — Liventur Indo`,
    description: svc.shortDesc,
  }
}

export default async function LayananDetailPage({ params }: Props) {
  const { slug } = await params
  const svc = SERVICES.find((s) => s.slug === slug)

  if (!svc) {
    notFound()
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0f2942]"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Beranda
      </Link>

      <span className="block text-xs font-bold uppercase tracking-wider text-amber-700">
        Layanan Liventur Indo
      </span>
      <h1 className="mt-1 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
        {svc.title}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
        {svc.shortDesc}
      </p>

      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">Cakupan Layanan</h2>
        <ul className="mt-4 space-y-3">
          {svc.highlights.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0f2942]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
          <Link
            href="/kontak"
            className="rounded-lg bg-[#0f2942] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#183d61]"
          >
            Ajukan Layanan Ini
          </Link>
          <Link
            href="/katalog"
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Lihat Katalog Terbitan
          </Link>
        </div>
      </div>
    </div>
  )
}
