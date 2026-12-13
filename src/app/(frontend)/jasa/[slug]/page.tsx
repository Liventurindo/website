import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, CheckCircle2, FileCheck2, MessageCircle } from 'lucide-react'
import { ServiceCalculator } from '@/components/ServiceCalculator'
import { getServicePageBySlug, SERVICE_PAGES } from '@/data/service-pages'
import { SITE_INFO } from '@/lib/data'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const svc = getServicePageBySlug(slug)
  if (!svc) return { title: 'Layanan — Liventur Indo' }
  return {
    title: svc.metaTitle,
    description: svc.metaDescription,
    alternates: { canonical: `/jasa/${svc.slug}` },
  }
}

export default async function JasaDetailPage({ params }: Props) {
  const { slug } = await params
  const svc = getServicePageBySlug(slug)

  if (!svc) {
    notFound()
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: svc.title,
        provider: { '@type': 'Organization', name: SITE_INFO.name, url: 'https://www.liventurindo.net' },
        areaServed: 'ID',
        description: svc.metaDescription,
      },
      {
        '@type': 'FAQPage',
        mainEntity: svc.faqs.map((i) => ({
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
          <Link
            href="/layanan-paket-penerbitan"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Semua Layanan Penerbitan
          </Link>
          <span className="block w-fit rounded-full border border-amber-300/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
            {svc.badge}
          </span>
          <h1 className="mt-4 max-w-3xl font-serif text-2xl font-bold leading-[1.2] sm:text-3xl md:text-4xl">
            {svc.heroHeadline}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {svc.heroSubheadline}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#kalkulator-layanan"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-[#0b1f33] hover:bg-amber-300"
            >
              Hitung Estimasi Biaya
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`${SITE_INFO.whatsappUrl}?text=${encodeURIComponent(`Halo Liventur Indo, saya ingin konsultasi layanan ${svc.title}.`)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/15"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Konsultasi Langsung
            </a>
          </div>

          <ul className="mt-8 grid gap-3 border-t border-white/15 pt-6 text-xs text-slate-200 sm:grid-cols-3 sm:text-sm">
            {svc.proofPoints.map((pt) => (
              <li key={pt} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Kalkulator Estimasi */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <ServiceCalculator
          mode={svc.calculatorMode}
          serviceTitle={svc.title}
          title={svc.calculatorTitle}
          subtitle={svc.calculatorSubtitle}
          unitLabel={svc.unitLabel}
          tiers={svc.tiers}
        />
      </section>

      {/* Pilihan Paket */}
      <section className="border-y border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Pilihan Tingkat Layanan
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
              Paket {svc.title}
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {svc.tiers.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col rounded-2xl border p-6 shadow-sm ${
                  tier.highlight
                    ? 'border-[#0f2942] bg-[#0f2942] text-white'
                    : 'border-slate-200 bg-[#faf9f6] text-slate-900'
                }`}
              >
                {tier.badge && (
                  <span
                    className={`w-fit rounded-full px-3 py-1 text-[11px] font-semibold ${
                      tier.highlight ? 'bg-amber-400 text-[#0b1f33]' : 'bg-amber-50 text-amber-900'
                    }`}
                  >
                    {tier.badge}
                  </span>
                )}
                <h3 className="mt-3 font-serif text-xl font-bold">{tier.name}</h3>
                <div className="mt-1.5 text-2xl font-bold">{tier.priceLabel}</div>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    tier.highlight ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  {tier.desc}
                </p>

                <ul className="mt-5 flex-1 space-y-2 text-sm">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          tier.highlight ? 'text-amber-300' : 'text-[#0f2942]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className={tier.highlight ? 'text-slate-100' : 'text-slate-700'}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`${SITE_INFO.whatsappUrl}?text=${encodeURIComponent(`Halo Liventur Indo, saya tertarik dengan ${svc.title} — ${tier.name}.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                    tier.highlight
                      ? 'bg-amber-400 text-[#0b1f33] hover:bg-amber-300'
                      : 'bg-[#0f2942] text-white hover:bg-[#183d61]'
                  }`}
                >
                  Pilih Paket Ini
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hasil & Alur Kerja */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
              Apa yang Anda Terima?
            </h2>
            <ul className="mt-5 space-y-3">
              {svc.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm"
                >
                  <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0f2942]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
              Alur Pengerjaan
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {svc.workflow.map((w) => (
                <div key={w.step} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <span className="font-serif text-2xl font-bold text-amber-600">{w.step}</span>
                  <h3 className="mt-2 text-base font-bold text-slate-900">{w.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        <h2 className="mb-6 text-center font-serif text-3xl font-bold text-slate-900">
          Pertanyaan Umum {svc.title}
        </h2>
        <div className="space-y-3">
          {svc.faqs.map((item) => (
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
