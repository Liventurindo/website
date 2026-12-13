'use client'

import React, { useEffect } from 'react'
import { useNav } from '@payloadcms/ui'

export const AdminIcon: React.FC = () => {
  const { setNavOpen } = useNav()

  useEffect(() => {
    if (window.innerWidth >= 768) {
      setNavOpen(true)
    }
  }, [setNavOpen])

  return (
    <img
      src="/images/logo.png"
      alt="Liventur Indo"
      width={24}
      height={24}
      style={{ borderRadius: '4px', objectFit: 'contain' }}
    />
  )
}

export const AdminLogo: React.FC = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
    <img
      src="/images/logo.png"
      alt="Liventur Indo"
      width={36}
      height={36}
      style={{ borderRadius: '6px', objectFit: 'contain' }}
    />
    <span style={{ fontWeight: 700, fontSize: '1.125rem' }}>Liventur Indo CMS</span>
  </div>
)
