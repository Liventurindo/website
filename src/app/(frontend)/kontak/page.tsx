import type { Metadata } from 'next'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { ContactForm } from '@/components/ContactForm'
import { SITE_INFO } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Kontak — Liventur Indo',
  description: 'Hubungi Liventur Indo untuk konsultasi penerbitan buku akademik dan pemesanan katalog.',
}

export default function KontakPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-10">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
          Hubungi Kami
        </span>
        <h1 className="mt-1 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
          Kontak & Alamat Redaksi
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          Kami siap membantu Anda dalam proses penerbitan buku akademik, pengurusan ISBN, maupun pemesanan buku.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Informasi Kontak</h2>
            <ul className="mt-5 space-y-4 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0f2942]" />
                <div>
                  <span className="block font-semibold text-slate-900">Alamat Kantor</span>
                  <span>{SITE_INFO.address}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0f2942]" />
                <div>
                  <span className="block font-semibold text-slate-900">Telepon / WhatsApp</span>
                  <a
                    href={SITE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#0f2942] hover:underline"
                  >
                    {SITE_INFO.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0f2942]" />
                <div>
                  <span className="block font-semibold text-slate-900">Email</span>
                  <a href={`mailto:${SITE_INFO.email}`} className="text-[#0f2942] hover:underline">
                    {SITE_INFO.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0f2942]" />
                <div className="w-full">
                  <span className="block font-semibold text-slate-900">Jam Operasional</span>
                  <div className="mt-1 space-y-1">
                    {SITE_INFO.hours.map((h) => (
                      <div key={h.day} className="flex justify-between text-xs sm:text-sm">
                        <span>{h.day}</span>
                        <span className="font-medium text-slate-800">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
