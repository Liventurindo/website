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
    label: 'Hak Cipta Program Komputer / Aplikasi',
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
    estimateTime: '6–12 bulan (masa pengumuman & substantif)',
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

function formatIDR(n: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n)
}

export function HkiCalculator() {
  const [selectedId, setSelectedId] = useState<HkiTypeId>('hak-cipta-buku')
  const [applicantType, setApplicantType] = useState<'umk' | 'umum'>('umk')
  const [qty, setQty] = useState(1)
  const [addSearch, setAddSearch] = useState(false)
  const [addPrint, setAddPrint] = useState(false)

  const option = useMemo(
    () => HKI_OPTIONS.find((o) => o.id === selectedId) ?? HKI_OPTIONS[0],
    [selectedId],
  )

  const breakdown = useMemo(() => {
    const pnbpUnit = applicantType === 'umk' ? option.pnbpUmk : option.pnbpUmum
    const pnbpTotal = pnbpUnit * qty
    const serviceTotal = option.serviceFee * qty
    const searchFee = addSearch ? 350000 : 0
    const printFee = addPrint ? 150000 : 0
    const grandTotal = pnbpTotal + serviceTotal + searchFee + printFee
    return { pnbpUnit, pnbpTotal, serviceTotal, searchFee, printFee, grandTotal }
  }, [option, applicantType, qty, addSearch, addPrint])

  const waText = encodeURIComponent(
    [
      'Halo Liventur Indo, saya ingin konsultasi pengurusan HKI dengan rincian estimasi berikut:',
      `- Jenis HKI: ${option.label}`,
      `- Kategori Pemohon: ${applicantType === 'umk' ? 'UMK / Lembaga Pendidikan / Akademisi' : 'Umum / Perusahaan'}`,
      `- ${option.unitLabel}: ${qty}`,
      addSearch ? '- Tambahan: Penelusuran awal & analisis dokumen DJKI' : null,
      addPrint ? '- Tambahan: Cetak sertifikat & arsip fisik' : null,
      `- Total Estimasi: ${formatIDR(breakdown.grandTotal)}`,
      'Mohon informasi jadwal dan kelengkapan dokumennya.',
    ]
      .filter(Boolean)
      .join('\n'),
  )

  return (
    <div
      id="kalkulator-hki"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md sm:p-8"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0f2942] text-amber-300">
          <Calculator className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-900">
            Kalkulator Estimasi Biaya HKI
          </h2>
          <p className="text-xs text-slate-500 sm:text-sm">
            Pisahkan perkiraan PNBP resmi DJKI dan biaya jasa pendampingan secara transparan.
          </p>
        </div>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div>
            <label htmlFor="hki-type" className="mb-1.5 block text-xs font-semibold text-slate-700">
              Jenis Kekayaan Intelektual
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

          <fieldset>
            <legend className="mb-2 block text-xs font-semibold text-slate-700">
              Kategori Pemohon
            </legend>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setApplicantType('umk')}
                className={`min-h-[44px] rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition sm:text-sm ${
                  applicantType === 'umk'
                    ? 'border-[#0f2942] bg-[#0f2942] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                UMK / Kampus / Dosen
                <span
                  className={`block text-[11px] font-normal ${
                    applicantType === 'umk' ? 'text-amber-200' : 'text-slate-500'
                  }`}
                >
                  Tarif khusus PNBP
                </span>
              </button>
              <button
                type="button"
                onClick={() => setApplicantType('umum')}
                className={`min-h-[44px] rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition sm:text-sm ${
                  applicantType === 'umum'
                    ? 'border-[#0f2942] bg-[#0f2942] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Umum / Perusahaan
                <span
                  className={`block text-[11px] font-normal ${
                    applicantType === 'umum' ? 'text-amber-200' : 'text-slate-500'
                  }`}
                >
                  Tarif reguler PNBP
                </span>
              </button>
            </div>
          </fieldset>

          <div>
            <label htmlFor="hki-qty" className="mb-1.5 block text-xs font-semibold text-slate-700">
              {option.unitLabel}
            </label>
            <div className="flex items-center gap-3">
              <input
                id="hki-qty"
                type="number"
                min={1}
                max={20}
                value={qty}
                onChange={(e) => {
                  const n = Math.max(1, Math.min(20, Number(e.target.value) || 1))
                  setQty(n)
                }}
                className="min-h-[44px] w-28 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-[#0f2942] focus:bg-white"
              />
              <span className="text-xs text-slate-500">
                Estimasi waktu: <strong className="text-slate-700">{option.estimateTime}</strong>
              </span>
            </div>
          </div>

          <fieldset className="space-y-2.5">
            <legend className="mb-1 block text-xs font-semibold text-slate-700">
              Layanan Tambahan (Opsional)
            </legend>
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
              <span className="flex items-center gap-2.5 text-slate-800">
                <input
                  type="checkbox"
                  checked={addSearch}
                  onChange={(e) => setAddSearch(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#0f2942]"
                />
                Penelusuran awal & analisis kesamaan DJKI
              </span>
              <span className="text-xs font-semibold text-slate-600">+Rp350.000</span>
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
              <span className="flex items-center gap-2.5 text-slate-800">
                <input
                  type="checkbox"
                  checked={addPrint}
                  onChange={(e) => setAddPrint(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#0f2942]"
                />
                Cetak sertifikat eksklusif & arsip fisik
              </span>
              <span className="text-xs font-semibold text-slate-600">+Rp150.000</span>
            </label>
          </fieldset>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-[#0f2942] p-6 text-white lg:col-span-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Rincian Estimasi
            </span>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-2 text-slate-200">
                <dt>PNBP DJKI ({qty}×)</dt>
                <dd className="font-semibold text-white">{formatIDR(breakdown.pnbpTotal)}</dd>
              </div>
              <div className="flex justify-between gap-2 text-slate-200">
                <dt>Jasa Pendampingan ({qty}×)</dt>
                <dd className="font-semibold text-white">{formatIDR(breakdown.serviceTotal)}</dd>
              </div>
              {breakdown.searchFee > 0 && (
                <div className="flex justify-between gap-2 text-slate-200">
                  <dt>Penelusuran Awal DJKI</dt>
                  <dd className="font-semibold text-white">{formatIDR(breakdown.searchFee)}</dd>
                </div>
              )}
              {breakdown.printFee > 0 && (
                <div className="flex justify-between gap-2 text-slate-200">
                  <dt>Cetak & Arsip Fisik</dt>
                  <dd className="font-semibold text-white">{formatIDR(breakdown.printFee)}</dd>
                </div>
              )}
              <div className="border-t border-white/15 pt-3 flex items-baseline justify-between gap-2">
                <dt className="text-sm font-semibold text-amber-200">Total Estimasi</dt>
                <dd className="font-serif text-2xl font-bold text-white">
                  {formatIDR(breakdown.grandTotal)}
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-[11px] leading-relaxed text-slate-300">
              *Angka di atas merupakan simulasi estimasi awal. Tarif PNBP resmi mengikuti regulasi DJKI Kemenkumham RI yang berlaku saat pengajuan dan akan dikonfirmasi tertulis sebelum pembayaran.
            </p>
          </div>

          <a
            href={`${WHATSAPP_URL}?text=${waText}`}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-3 text-sm font-bold text-[#0b1f33] transition hover:bg-amber-300"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Konsultasi & Ajukan via WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
