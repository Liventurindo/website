import Image from 'next/image'
import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { SERVICES, SITE_INFO } from '@/lib/data'

export function Footer() {
  return (
    <footer className="bg-[#0b1f33] text-slate-300">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 sm:py-14 md:grid-cols-4 md:gap-10">
        <div className="col-span-2 space-y-4 md:col-span-1">
          <div className="flex items-center gap-2.5 text-white">
            <Image
              src="/images/logo.png"
              alt="Logo Liventur Indo"
              width={40}
              height={40}
              className="h-10 w-10 rounded-lg bg-white p-1 object-contain"
            />
            <span className="text-lg font-bold tracking-tight">{SITE_INFO.name}</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Perusahaan penerbitan nasional di Indonesia yang berfokus secara profesional pada penerbitan buku-buku akademik independen.
          </p>
        </div>

        <nav aria-label="Menu footer">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Menu</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/" className="hover:text-amber-300 transition">Home</Link></li>
            <li><Link href="/tentang-kami" className="hover:text-amber-300 transition">Tentang Kami</Link></li>
            <li><Link href="/katalog" className="hover:text-amber-300 transition">Katalog</Link></li>
            <li><Link href="/blog" className="hover:text-amber-300 transition">Blog</Link></li>
            <li><Link href="/kontak" className="hover:text-amber-300 transition">Kontak</Link></li>
          </ul>
        </nav>

        <nav aria-label="Layanan footer">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Layanan</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/layanan-jurnal" className="hover:text-amber-300 transition">Layanan Jurnal</Link></li>
            <li><Link href="/layanan-hki" className="hover:text-amber-300 transition">Layanan HKI</Link></li>
            <li><Link href="/layanan-paket-penerbitan" className="hover:text-amber-300 transition">Paket Penerbitan</Link></li>
            {SERVICES.map((svc) => (
              <li key={svc.slug}>
                <Link href={`/layanan/${svc.slug}`} className="hover:text-amber-300 transition">
                  {svc.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 md:col-span-1">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Kontak</h3>
          <address className="not-italic">
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                <span>{SITE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                <a href={SITE_INFO.whatsappUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                  {SITE_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                <a href={`mailto:${SITE_INFO.email}`} className="hover:text-white">
                  {SITE_INFO.email}
                </a>
              </li>
            </ul>
          </address>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6">
          <p>&copy; {new Date().getFullYear()} {SITE_INFO.name}. All rights reserved.</p>
          <Link href="/admin" className="hover:text-slate-300">
            Admin CMS
          </Link>
        </div>
      </div>
    </footer>
  )
}
