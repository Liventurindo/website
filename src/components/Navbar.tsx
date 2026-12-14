'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { PUBLISHING_SERVICES } from '@/data/publishing-services'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/tentang-kami', label: 'Tentang Kami' },
  { href: '/katalog', label: 'Katalog' },
  { href: '/blog', label: 'Blog' },
]

export function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const isServicesActive =
    pathname.startsWith('/layanan') || pathname.startsWith('/jasa')

  useEffect(() => {
    setServicesOpen(false)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false)
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setServicesOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-slate-900">
          <Image
            src="/images/logo.png"
            alt="Logo Liventur Indo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg object-contain"
            priority
          />
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight">Liventur Indo</span>
            <span className="block text-[11px] font-medium text-slate-500">Penerbit Buku Akademik</span>
          </div>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-medium transition-colors ${
                  active ? 'font-semibold text-[#0f2942]' : 'text-slate-600 hover:text-[#0f2942]'
                }`}
              >
                {item.label}
              </Link>
            )
          })}

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 py-1 text-sm font-medium transition-colors ${
                isServicesActive || servicesOpen
                  ? 'font-semibold text-[#0f2942]'
                  : 'text-slate-600 hover:text-[#0f2942]'
              }`}
            >
              Layanan
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div className="absolute right-0 top-full pt-2">
                <div
                  role="menu"
                  aria-label="Submenu Layanan Penerbitan dan Percetakan"
                  className="grid w-[540px] grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl"
                >
                  {PUBLISHING_SERVICES.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={svc.href}
                      role="menuitem"
                      onClick={() => setServicesOpen(false)}
                      className="group rounded-xl px-3 py-2.5 transition hover:bg-slate-50"
                    >
                      <span className="block text-sm font-semibold text-slate-900 group-hover:text-[#0f2942]">
                        {svc.title}
                      </span>
                      <span className="mt-0.5 line-clamp-1 block text-xs text-slate-500">
                        {svc.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/kontak"
            className="rounded-lg bg-[#0f2942] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#183d61]"
          >
            Hubungi Kami
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi mobile"
          className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center rounded-md px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((v) => !v)}
                aria-expanded={mobileServicesOpen}
                className="flex min-h-[44px] w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                <span>Layanan</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileServicesOpen && (
                <div className="mt-1 ml-2 flex flex-col gap-1 border-l-2 border-amber-300 pl-3">
                  {PUBLISHING_SERVICES.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={svc.href}
                      onClick={() => {
                        setMobileServicesOpen(false)
                        setMobileOpen(false)
                      }}
                      className="flex min-h-[40px] items-center rounded-md px-2 py-1 text-sm text-slate-600 hover:bg-slate-100 hover:text-[#0f2942]"
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/kontak"
              onClick={() => setMobileOpen(false)}
              className="mt-2 min-h-[44px] flex items-center justify-center rounded-lg bg-[#0f2942] px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Hubungi Kami
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
