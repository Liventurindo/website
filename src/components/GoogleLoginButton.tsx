'use client'

import React from 'react'
import { useSearchParams } from 'next/navigation'

export const GoogleLoginButton: React.FC = () => {
  const searchParams = useSearchParams()
  const oauthError = searchParams?.get('oauth_error')

  return (
    <div style={{ marginTop: '1.25rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '1rem',
          color: 'var(--theme-elevation-500)',
          fontSize: '0.8125rem',
        }}
      >
        <div style={{ flex: 1, height: '1px', background: 'var(--theme-elevation-200)' }} />
        <span>atau</span>
        <div style={{ flex: 1, height: '1px', background: 'var(--theme-elevation-200)' }} />
      </div>

      {oauthError && (
        <div
          style={{
            marginBottom: '0.75rem',
            padding: '0.625rem 0.75rem',
            borderRadius: '4px',
            background: '#fef2f2',
            color: '#991b1b',
            fontSize: '0.8125rem',
            border: '1px solid #fecaca',
          }}
        >
          {oauthError}
        </div>
      )}

      <a
        href="/api/auth/google"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.625rem',
          width: '100%',
          padding: '0.6875rem 1rem',
          borderRadius: '4px',
          border: '1px solid var(--theme-elevation-250)',
          background: 'var(--theme-elevation-0)',
          color: 'var(--theme-elevation-900)',
          fontSize: '0.875rem',
          fontWeight: 600,
          textDecoration: 'none',
          cursor: 'pointer',
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.545-5.17 3.545-8.97Z"
          />
          <path
            fill="#34A853"
            d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96h-3.98v3.14C3.525 21.3 7.565 24 12.255 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.535 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62h-3.98a11.98 11.98 0 0 0 0 10.76l3.98-3.14Z"
          />
          <path
            fill="#EA4335"
            d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0 7.565 0 3.525 2.7 1.555 6.62l3.98 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
          />
        </svg>
        Masuk dengan Google (Gmail)
      </a>
    </div>
  )
}
