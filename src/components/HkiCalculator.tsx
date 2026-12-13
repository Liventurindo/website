'use client'

import { useMemo, useState } from 'react'
import { Calculator, MessageCircle } from 'lucide-react'

const WHATSAPP_URL = 'https://wa.me/6281221759136'

type HkiTypeId =
  | 'hak-cipta-buku'
  | 'hak-cipta-software'
  | 'merek'
  | 'desain-industri'
  | 'paten-sederhana'
  | 'paten'

interface HkiOption {
  id: HkiTypeId
  label: string
  unitLabel: string
  pnbpUmk: number
  pnbpUmum: number
  serviceFee: number
  estimateTime: string
}

const HKI_OPTIONS: HkiOption[] = [
  {
    id: 'hak-cipta-buku',
    label: 'Hak Cipta (Buku, Modul, Karya Ilmiah, Seni)',
    unitLabel: 'Jumlah Karya',
    pnbpUmk: 200000,
    pnbpUmum: 400000,
    serviceFee: 250000,
    estimateTime: '1–5 hari kerja (e-Sertifikat DJKI)',
  },
  {
    id: 'hak-cipta-software',
    label: 'Hak Cipta Program Komputer / Software',
    unitLabel: 'Jumlah Program',
    pnbpUmk: 300000,
    pnbpUmum: 600000,
    serviceFee: 500000,
    estimateTime: '1–7 hari kerja (e-Sertifikat DJKI)',
  },
  {
    id: 'merek',
    label: 'Merek Dagang / Jasa (Per Kelas)',
    unitLabel: 'Jumlah Kelas Merek',
    pnbpUmk: 500000,
    pnbpUmum: 1800000,
    serviceFee: 950000,
    estimateTime: '6–12 bulan (pengumuman & substantif)',
  },
  {
    id: 'desain-industri',
    label: 'Desain Industri',
    unitLabel: 'Jumlah Desain',
    pnbpUmk: 250000,
    pnbpUmum: 800000,
    serviceFee: 1500000,
    estimateTime: '6–10 bulan',
  },
  {
    id: 'paten-sederhana',
    label: 'Paten Sederhana',
    unitLabel: 'Jumlah Invensi',
    pnbpUmk: 200000,
    pnbpUmum: 800000,
    serviceFee: 2750000,
    estimateTime: '6–12 bulan',
  },
  {
    id: 'paten',
    label: 'Paten Biasa',
    unitLabel: 'Jumlah Invensi',
    pnbpUmk: 350000,
    pnbpUmum: 1250000,
    serviceFee: 4500000,
    estimateTime: '12–24 bulan',
  },
]

const ADDONS = [
  { id: 'search', label: 'Penelusuran Kesamaan', price: 500000 },
  { id: 'consult', label: 'Konsultasi Mendalam', price: 750000 },
  { id: 'monitor', label: 'Monitoring 1 Tahun', price: 1000000 },
  { id: 'print', label: 'Sertifikat Cetak', price: 250000 },
  { id: 'translate', label: 'Translasi Dokumen', price: 500000 },
] as const

function formatIDR(n: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n)
}

export function HkiCalculator() {
  const [applicantName, setApplicantName] = useState('')
  const [applicantType, setApplicantType] = useState<'umk' | 'umum'>('umk')
  const [workTitle, setWorkTitle] = useState('')
  const [selectedId, setSelectedId] = useState<HkiTypeId>('hak-cipta-buku')
  const [qty, setQty] = useState(1)
  const [urgency, setUrgency] = useState<'normal' | 'express'>('normal')
  const [selectedAddons, setSelectedAddons] = useState<string[]>([])
  const [extraBrandClasses, setExtraBrandClasses] = useState(0)
  const [description, setDescription] = useState('')

  const option = useMemo(
    () => HKI_OPTIONS.find((o) => o.id === selectedId) ?? HKI_OPTIONS[0],
    [selectedId],
  )

  function toggleAddon(id: string) {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  const breakdown = useMemo(() => {
    const pnbpUnit = applicantType === 'umk' ? option.pnbpUmk : option.pnbpUmum
    const pnbpTotal = pnbpUnit * qty
    const baseServiceTotal = option.serviceFee * qty
    const expressSurcharge = urgency === 'express' ? Math.round(baseServiceTotal * 0.5) : 0
    const addonItems = ADDONS.filter((a) => selectedAddons.includes(a.id))
    const addonsTotal = addonItems.reduce((sum, a) => sum + a.price, 0)
    const extraClassFee = extraBrandClasses * 1500000
    const grandTotal = pnbpTotal + baseServiceTotal + expressSurcharge + addonsTotal + extraClassFee
    return {
      pnbpTotal,
      baseServiceTotal,
      expressSurcharge,
      addonItems,
      addonsTotal,
      extraClassFee,
      grandTotal,
    }
  }, [option, applicantType, qty, urgency, selectedAddons, extraBrandClasses])

  const waText = encodeURIComponent(
    [
      'Halo Liventur Indo, saya ingin menghitung & mengajukan pengurusan HKI:',
      applicantName.trim() ? `- Nama Pemohon: ${applicantName.trim()}` : null,
      `- Jenis Pemohon: ${applicantType === 'umk' ? 'Perseorangan / UMK / Kampus' : 'Umum / Badan Usaha'}`,
      workTitle.trim() ? `- Judul/Nama Karya: ${workTitle.trim()}` : null,
      `- Kategori/Bidang: ${option.label}`,
      `- ${option.unitLabel}: ${qty}`,
      `- Tingkat Urgensi: ${urgency === 'express' ? 'Express (+50% jasa)' : 'Normal'}`,
      breakdown.addonItems.length > 0
        ? `- Layanan Tambahan: ${breakdown.addonItems.map((a) => a.label).join(', ')}`
        : null,
      extraBrandClasses > 0 ? `- Kelas Tambahan Merek: ${extraBrandClasses} kelas` : null,
      description.trim() ? `- Deskripsi Singkat: ${description.trim()}` : null,
      `- Total Estimasi: ${formatIDR(breakdown.grandTotal)}`,
      'Mohon konfirmasi jadwal dan kelengkapan dokumen.',
    ]
      .filter(Boolean)
      .join('\n'),
  )

  return (
    <div
      id="kalkulator-hki"
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-md sm:p-8"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0f2942] text-amber-300">
          <Calculator className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900">
            Kalkulator Estimasi Biaya HKI
          </h2>
          <p className="text-xs text-slate-500 sm:text-sm">
            Lengkapi detail karya untuk melihat rincian PNBP resmi DJKI, jasa pendampingan, dan opsi tambahan.
          </p>
        </div>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="hki-name" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Nama Pemohon / Pencipta
              </label>
              <input
                id="hki-name"
                type="text"
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="Nama lengkap sesuai KTP"
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0f2942] focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="hki-applicant-type" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Jenis Pemohon
              </label>
              <select
                id="hki-applicant-type"
                value={applicantType}
                onChange={(e) => setApplicantType(e.target.value as 'umk' | 'umum')}
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-[#0f2942] focus:bg-white"
              >
                <option value="umk">Perseorangan / UMK / Kampus</option>
                <option value="umum">Umum / Badan Usaha</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="hki-title" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Judul / Nama Karya
              </label>
              <input
                id="hki-title"
                type="text"
                value={workTitle}
                onChange={(e) => setWorkTitle(e.target.value)}
                placeholder="Judul karya / merek / invensi"
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0f2942] focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="hki-type" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Kategori / Bidang
              </label>
              <select
                id="hki-type"
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value as HkiTypeId)}
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-[#0f2942] focus:bg-white"
              >
                {HKI_OPTIONS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="hki-qty" className="mb-1.5 block text-xs font-semibold text-slate-700">
                {option.unitLabel}
              </label>
              <input
                id="hki-qty"
                type="number"
                min={1}
                max={20}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-[#0f2942] focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="hki-extra-class" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Kelas Tambahan Merek (+Rp1.500.000/kelas)
              </label>
              <input
                id="hki-extra-class"
                type="number"
                min={0}
                max={10}
                value={extraBrandClasses}
                onChange={(e) =>
                  setExtraBrandClasses(Math.max(0, Math.min(10, Number(e.target.value) || 0)))
                }
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-[#0f2942] focus:bg-white"
              />
            </div>
          </div>

          <fieldset>
            <legend className="mb-2 block text-xs font-semibold text-slate-700">
              Tingkat Urgensi
            </legend>
            <div className="grid grid-cols-2 gap-3">
              <label
                className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition ${
                  urgency === 'normal'
                    ? 'border-[#0f2942] bg-[#0f2942]/5 text-[#0f2942]'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <input
                  type="radio"
                  name="hki-urgency"
                  checked={urgency === 'normal'}
                  onChange={() => setUrgency('normal')}
                  className="accent-[#0f2942]"
                />
                Normal
              </label>
              <label
                className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition ${
                  urgency === 'express'
                    ? 'border-[#0f2942] bg-[#0f2942]/5 text-[#0f2942]'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <input
                  type="radio"
                  name="hki-urgency"
                  checked={urgency === 'express'}
                  onChange={() => setUrgency('express')}
                  className="accent-[#0f2942]"
                />
                Express (+50% jasa)
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 block text-xs font-semibold text-slate-700">
              Layanan Tambahan
            </legend>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {ADDONS.map((addon) => {
                const checked = selectedAddons.includes(addon.id)
                return (
                  <label
                    key={addon.id}
                    className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-xs transition ${
                      checked
                        ? 'border-[#0f2942] bg-[#0f2942]/5 text-slate-900'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2 font-medium">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(addon.id)}
                        className="h-4 w-4 rounded accent-[#0f2942]"
                      />
                      {addon.label}
                    </span>
                    <span className="shrink-0 font-semibold text-slate-600">
                      +{formatIDR(addon.price)}
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor="hki-desc" className="mb-1.5 block text-xs font-semibold text-slate-700">
              Deskripsi Singkat
            </label>
            <textarea
              id="hki-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan singkat karya, tujuan pengajuan, atau target waktu..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0f2942] focus:bg-white"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-[#0f2942] p-6 text-white lg:col-span-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Rincian Estimasi
            </span>
            <p className="mt-1 text-xs text-slate-300">
              Estimasi proses: <strong className="text-white">{option.estimateTime}</strong>
            </p>

            <dl className="mt-5 space-y-2.5 text-sm">
              <div className="flex justify-between gap-2 text-slate-200">
                <dt>PNBP DJKI ({qty}×)</dt>
                <dd className="font-semibold text-white">{formatIDR(breakdown.pnbpTotal)}</dd>
              </div>
              <div className="flex justify-between gap-2 text-slate-200">
                <dt>Jasa Pendampingan ({qty}×)</dt>
                <dd className="font-semibold text-white">{formatIDR(breakdown.baseServiceTotal)}</dd>
              </div>
              {breakdown.expressSurcharge > 0 && (
                <div className="flex justify-between gap-2 text-amber-200">
                  <dt>Urgensi Express (+50% jasa)</dt>
                  <dd className="font-semibold">{formatIDR(breakdown.expressSurcharge)}</dd>
                </div>
              )}
              {breakdown.addonItems.map((addon) => (
                <div key={addon.id} className="flex justify-between gap-2 text-slate-200">
                  <dt>{addon.label}</dt>
                  <dd className="font-semibold text-white">{formatIDR(addon.price)}</dd>
                </div>
              ))}
              {breakdown.extraClassFee > 0 && (
                <div className="flex justify-between gap-2 text-slate-200">
                  <dt>Kelas Tambahan Merek ({extraBrandClasses}×)</dt>
                  <dd className="font-semibold text-white">{formatIDR(breakdown.extraClassFee)}</dd>
                </div>
              )}
              <div className="flex items-baseline justify-between gap-2 border-t border-white/15 pt-3">
                <dt className="text-sm font-semibold text-amber-200">Total Estimasi</dt>
                <dd className="font-serif text-2xl font-bold text-white">
                  {formatIDR(breakdown.grandTotal)}
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-[11px] leading-relaxed text-slate-300">
              *Angka di atas adalah estimasi awal. Tarif PNBP resmi mengikuti ketentuan DJKI Kemenkumham RI saat pengajuan dan dikonfirmasi tertulis sebelum pembayaran.
            </p>
          </div>

          <a
            href={`${WHATSAPP_URL}?text=${waText}`}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-3 text-sm font-bold text-[#0b1f33] transition hover:bg-amber-300"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Hitung &amp; Ajukan via WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
