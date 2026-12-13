'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth, useNav } from '@payloadcms/ui'
import {
  BookOpen,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Inbox,
  LogOut,
  UserCog,
  Users,
  X,
} from 'lucide-react'

const NAV_ITEMS = [
  { href: '/admin/collections/books', label: 'Katalog Buku', sub: 'Books', icon: BookOpen },
  { href: '/admin/collections/posts', label: 'Artikel & Blog', sub: 'Posts', icon: FileText },
  { href: '/admin/collections/media', label: 'Media & Cover', sub: 'Media', icon: ImageIcon },
  { href: '/admin/collections/inquiries', label: 'Pesan Masuk', sub: 'Inquiries', icon: Inbox },
  { href: '/admin/collections/users', label: 'Pengguna', sub: 'Users', icon: Users },
]

export const AdminNav: React.FC = () => {
  const pathname = usePathname()
  const { user } = useAuth()
  const { navOpen, setNavOpen } = useNav()

  useEffect(() => {
    if (window.innerWidth >= 768) {
      setNavOpen(true)
    }
  }, [setNavOpen])

  const displayName =
    (user as { name?: string; email?: string } | null)?.name ||
    user?.email?.split('@')[0] ||
    'Admin'
  const email = user?.email || 'admin@liventurindo.net'
  const initials = displayName.slice(0, 2).toUpperCase()

  return (
    <aside
      className={`nav atigrafity-nav ${navOpen ? 'nav--nav-open nav--nav-animate' : ''} nav--nav-hydrated`}
      inert={!navOpen ? true : undefined}
    >
      <div className="atigrafity-nav__inner">
        {/* Top Branding */}
        <div className="atigrafity-nav__brand">
          <Link href="/admin/collections/books" className="atigrafity-nav__brand-link">
            <div className="atigrafity-nav__logo-box">
              <img src="/images/logo.png" alt="Liventur Indo" width={26} height={26} />
            </div>
            <div className="atigrafity-nav__brand-text">
              <span className="atigrafity-nav__title">Liventur Indo</span>
              <span className="atigrafity-nav__subtitle">Admin CMS</span>
            </div>
          </Link>

          <div className="atigrafity-nav__utils">
            <Link
              href="/"
              target="_blank"
              rel="noreferrer"
              title="Lihat Website"
              className="atigrafity-nav__util-btn"
            >
              <ExternalLink size={15} />
            </Link>
            <button
              type="button"
              onClick={() => setNavOpen(false)}
              aria-label="Close Menu"
              className="atigrafity-nav__util-btn atigrafity-nav__close-mobile"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="atigrafity-nav__section">
          <div className="atigrafity-nav__section-label">Manajemen Konten</div>
          <nav className="atigrafity-nav__list" aria-label="Navigasi CMS">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const active = pathname?.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    if (window.innerWidth < 768) setNavOpen(false)
                  }}
                  className={`atigrafity-nav__item ${active ? 'is-active' : ''}`}
                >
                  <Icon size={16} className="atigrafity-nav__icon" />
                  <span className="atigrafity-nav__item-label">{item.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Bottom User Profile */}
        <div className="atigrafity-nav__footer">
          <Link
            href="/admin/account"
            onClick={() => {
              if (window.innerWidth < 768) setNavOpen(false)
            }}
            className={`atigrafity-nav__profile ${pathname === '/admin/account' ? 'is-active' : ''}`}
          >
            <div className="atigrafity-nav__avatar">{initials}</div>
            <div className="atigrafity-nav__user-info">
              <span className="atigrafity-nav__user-name">{displayName}</span>
              <span className="atigrafity-nav__user-email">{email}</span>
            </div>
            <UserCog size={15} className="atigrafity-nav__user-cog" />
          </Link>

          <Link href="/admin/logout" className="atigrafity-nav__logout">
            <LogOut size={14} />
            <span>Keluar</span>
          </Link>
        </div>
      </div>
    </aside>
  )
}
