'use client'

import { useMemo, useState } from 'react'
import { Calculator, MessageCircle } from 'lucide-react'
import type { CalculatorMode, ServicePackageTier } from '@/data/service-pages'

const WHATSAPP_URL = 'https://wa.me/6281221759136'

function formatIDR(n: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n)
}

interface Props {
  mode: CalculatorMode
  serviceTitle: string
  title: string
  subtitle: string
  unitLabel?: string
  tiers: ServicePackageTier[]
}

export function ServiceCalculator({
  mode,
  serviceTitle,
  title,
  subtitle,
  unitLabel = 'Jumlah Halaman',
  tiers,
}: Props) {
  // Shared / package state
  const [selectedTierIdx, setSelectedTierIdx] = useState(Math.min(1, tiers.length - 1))
  const [pages, setPages] = useState(120)
  const [express, setExpress] = useState(false)

  // Printing state
  const [size, setSize] = useState<'A5' | 'UNESCO' | 'B5'>('A5')
  const [colorPages, setColorPages] = useState(0)
  const [paper, setPaper] = useState<'bookpaper' | 'hvs'>('bookpaper')
  const [binding, setBinding] = useState<'softcover' | 'hardcover'>('softcover')
  const [copies, setCopies] = useState(50)

  const calculation = useMemo(() => {
    if (mode === 'printing') {
      const sizeMultiplier = size === 'B5' ? 1.25 : size === 'UNESCO' ? 1.12 : 1
      const paperPerPage = paper === 'hvs' ? 120 : 105
      const bwPages = Math.max(0, pages - colorPages)
      const interiorCost = Math.round((bwPages * paperPerPage + colorPages * 450) * sizeMultiplier)
      const coverCost = binding === 'hardcover' ? 16000 : 5500
      const baseUnit = interiorCost + coverCost
      const discount =
        copies >= 500 ? 0.72 : copies >= 100 ? 0.8 : copies >= 50 ? 0.88 : copies >= 25 ? 0.94 : 1
      const unitPrice = Math.max(12000, Math.round((baseUnit * discount) / 500) * 500)
      const total = unitPrice * copies
      return {
        primaryLabel: 'Estimasi Harga per Buku',
        primaryValue: formatIDR(unitPrice),
        total,
        summaryLines: [
          `Ukuran: ${size}, Total Halaman: ${pages} (${colorPages} berwarna)`,
          `Kertas: ${paper === 'bookpaper' ? 'Bookpaper 60g' : 'HVS 70g'}, Jilid: ${binding}`,
          `Oplah: ${copies} eksemplar (${formatIDR(unitPrice)}/eks)`,
        ],
      }
    }

    const tier = tiers[selectedTierIdx] ?? tiers[0]
    if (mode === 'per-page') {
      const base = tier.unitPrice * pages
      const expressFee = express ? Math.round(base * 0.35) : 0
      const total = base + expressFee
      return {
        primaryLabel: `Tarif ${tier.name}`,
        primaryValue: tier.priceLabel,
        total,
        summaryLines: [
          `Paket: ${tier.name} (${tier.priceLabel})`,
          `${unitLabel}: ${pages} halaman`,
          express ? 'Urgensi: Express (+35%)' : 'Urgensi: Normal',
        ],
      }
    }

    const base = tier.unitPrice
    const expressFee = express ? Math.round(base * 0.35) : 0
    const total = base + expressFee
    return {
      primaryLabel: `Paket Dipilih`,
      primaryValue: tier.name,
      total,
      summaryLines: [
        `Paket: ${tier.name} (${tier.priceLabel})`,
        express ? 'Urgensi: Express (+35%)' : 'Urgensi: Normal',
      ],
    }
  }, [mode, tiers, selectedTierIdx, pages, express, size, colorPages, paper, binding, copies, unitLabel])

  const waText = encodeURIComponent(
    [
      `Halo Liventur Indo, saya ingin konsultasi layanan ${serviceTitle}:`,
      ...calculation.summaryLines.map((l) => `- ${l}`),
      `- Total Estimasi: ${formatIDR(calculation.total)}`,
      'Mohon informasi jadwal dan langkah selanjutnya.',
    ].join('\n'),
  )

  return (
    <div
      id="kalkulator-layanan"
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-md sm:p-8"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0f2942] text-amber-300">
          <Calculator className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900">{title}</h2>
          <p className="text-xs text-slate-500 sm:text-sm">{subtitle}</p>
        </div>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {mode === 'printing' ? (
            <>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="print-size" className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Ukuran Buku
                  </label>
                  <select
                    id="print-size"
                    value={size}
                    onChange={(e) => setSize(e.target.value as 'A5' | 'UNESCO' | 'B5')}
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900"
                  >
                    <option value="A5">A5 (14,8 × 21 cm)</option>
                    <option value="UNESCO">UNESCO (15,5 × 23 cm)</option>
                    <option value="B5">B5 (17,6 × 25 cm)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="print-pages" className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Total Halaman
                  </label>
                  <input
                    id="print-pages"
                    type="number"
                    min={40}
                    max={800}
                    value={pages}
                    onChange={(e) => setPages(Math.max(40, Math.min(800, Number(e.target.value) || 40)))}
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="print-color" className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Halaman Berwarna
                  </label>
                  <input
                    id="print-color"
                    type="number"
                    min={0}
                    max={pages}
                    value={colorPages}
                    onChange={(e) =>
                      setColorPages(Math.max(0, Math.min(pages, Number(e.target.value) || 0)))
                    }
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="print-paper" className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Jenis Kertas
                  </label>
                  <select
                    id="print-paper"
                    value={paper}
                    onChange={(e) => setPaper(e.target.value as 'bookpaper' | 'hvs')}
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900"
                  >
                    <option value="bookpaper">Bookpaper 60g (Krem)</option>
                    <option value="hvs">HVS 70g (Putih)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="print-binding" className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Jenis Jilid
                  </label>
                  <select
                    id="print-binding"
                    value={binding}
                    onChange={(e) => setBinding(e.target.value as 'softcover' | 'hardcover')}
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900"
                  >
                    <option value="softcover">Softcover Laminasi</option>
                    <option value="hardcover">Hardcover</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="print-copies" className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Jumlah Eksemplar
                  </label>
                  <input
                    id="print-copies"
                    type="number"
                    min={1}
                    max={2000}
                    value={copies}
                    onChange={(e) => setCopies(Math.max(1, Math.min(2000, Number(e.target.value) || 1)))}
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <label htmlFor="svc-tier" className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Pilih Paket / Tingkat Layanan
                </label>
                <select
                  id="svc-tier"
                  value={selectedTierIdx}
                  onChange={(e) => setSelectedTierIdx(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900"
                >
                  {tiers.map((t, idx) => (
                    <option key={t.name} value={idx}>
                      {t.name} — {t.priceLabel}
                    </option>
                  ))}
                </select>
              </div>

              {mode === 'per-page' && (
                <div>
                  <label htmlFor="svc-pages" className="mb-1.5 block text-xs font-semibold text-slate-700">
                    {unitLabel}
                  </label>
                  <input
                    id="svc-pages"
                    type="number"
                    min={5}
                    max={1000}
                    value={pages}
                    onChange={(e) => setPages(Math.max(5, Math.min(1000, Number(e.target.value) || 5)))}
                    className="min-h-[44px] w-40 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900"
                  />
                </div>
              )}

              <label className="flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
                <span className="flex items-center gap-2.5 font-medium text-slate-800">
                  <input
                    type="checkbox"
                    checked={express}
                    onChange={(e) => setExpress(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#0f2942]"
                  />
                  Prioritas Express (pengerjaan lebih cepat)
                </span>
                <span className="text-xs font-semibold text-slate-600">+35%</span>
              </label>
            </>
          )}
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-[#0f2942] p-6 text-white lg:col-span-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Estimasi Biaya
            </span>
            <div className="mt-3 text-xs text-slate-300">{calculation.primaryLabel}</div>
            <div className="mt-0.5 text-lg font-bold text-white">{calculation.primaryValue}</div>

            <div className="mt-4 space-y-1.5 border-t border-white/15 pt-4 text-xs text-slate-200">
              {calculation.summaryLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className="mt-4 flex items-baseline justify-between border-t border-white/15 pt-3">
              <span className="text-sm font-semibold text-amber-200">Total Estimasi</span>
              <span className="font-serif text-2xl font-bold text-white">
                {formatIDR(calculation.total)}
              </span>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-slate-300">
              *Nominal bersifat simulasi awal. Penawaran resmi tertulis dikirim setelah pemeriksaan file/naskah.
            </p>
          </div>

          <a
            href={`${WHATSAPP_URL}?text=${waText}`}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-3 text-sm font-bold text-[#0b1f33] transition hover:bg-amber-300"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Kirim Estimasi ke WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
