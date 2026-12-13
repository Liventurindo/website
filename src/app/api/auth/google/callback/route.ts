import crypto from 'crypto'
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { generatePayloadCookie, getPayload, jwtSign } from 'payload'
import config from '@payload-config'

function getBaseUrl(req: Request): string {
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host')
  const proto = req.headers.get('x-forwarded-proto') || (host?.includes('localhost') ? 'http' : 'https')
  if (host) {
    return `${proto}://${host}`
  }
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
  }
  const url = new URL(req.url)
  return `${url.protocol}//${url.host}`
}

function redirectError(baseUrl: string, message: string) {
  return NextResponse.redirect(
    `${baseUrl}/admin/login?oauth_error=${encodeURIComponent(message)}`,
  )
}

export async function GET(req: Request) {
  const baseUrl = getBaseUrl(req)
  const url = new URL(req.url)
  const code = url.searchParams.get('code')
  const state = url.searchParams.get('state')
  const error = url.searchParams.get('error')

  if (error) {
    return redirectError(baseUrl, `Login Google dibatalkan: ${error}`)
  }

  const cookieStore = await cookies()
  const savedState = cookieStore.get('google_oauth_state')?.value

  if (!code || !state || !savedState || state !== savedState) {
    return redirectError(baseUrl, 'Sesi OAuth tidak valid atau kedaluwarsa. Silakan coba lagi.')
  }

  const clientId = process.env.GOOGLE_CLIENT_ID
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET
  if (!clientId || !clientSecret) {
    return redirectError(baseUrl, 'Konfigurasi Google OAuth belum lengkap.')
  }

  if (!process.env.DATABASE_URI) {
    return redirectError(baseUrl, 'DATABASE_URI PostgreSQL belum dikonfigurasi.')
  }

  try {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: `${baseUrl}/api/auth/google/callback`,
        grant_type: 'authorization_code',
      }),
    })

    const tokenData = (await tokenRes.json()) as { access_token?: string; error?: string }
    if (!tokenRes.ok || !tokenData.access_token) {
      return redirectError(baseUrl, 'Gagal menukar token Google OAuth.')
    }

    const userInfoRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    })
    const profile = (await userInfoRes.json()) as {
      sub?: string
      email?: string
      email_verified?: boolean
      name?: string
    }

    if (!profile.email || !profile.email_verified) {
      return redirectError(baseUrl, 'Email Google belum terverifikasi.')
    }

    const email = profile.email.toLowerCase().trim()
    const allowedList = (process.env.ADMIN_ALLOWED_EMAILS || '')
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)

    const payload = await getPayload({ config })
    const existing = await payload.find({
      collection: 'users',
      where: { email: { equals: email } },
      limit: 1,
    })

    let user = existing.docs[0]

    if (!user) {
      if (allowedList.length > 0 && !allowedList.includes(email)) {
        return redirectError(
          baseUrl,
          `Akun ${email} tidak memiliki izin akses admin CMS.`,
        )
      }
      if (allowedList.length === 0) {
        return redirectError(
          baseUrl,
          `Akun ${email} belum terdaftar di CMS. Tambahkan email ke ADMIN_ALLOWED_EMAILS atau buat user di /admin terlebih dahulu.`,
        )
      }

      user = await payload.create({
        collection: 'users',
        data: {
          email,
          name: profile.name || email.split('@')[0],
          googleId: profile.sub || '',
          password: crypto.randomBytes(32).toString('hex'),
        },
      })
    } else if (allowedList.length > 0 && !allowedList.includes(email)) {
      return redirectError(baseUrl, `Akun ${email} tidak diizinkan masuk.`)
    }

    const usersCollection = payload.collections['users']
    const tokenExpiration = usersCollection.config.auth.tokenExpiration
    const { token } = await jwtSign({
      fieldsToSign: {
        id: user.id,
        email: user.email,
        collection: 'users',
      },
      secret: payload.secret,
      tokenExpiration,
    })

    const authCookie = generatePayloadCookie({
      collectionAuthConfig: usersCollection.config.auth,
      cookiePrefix: payload.config.cookiePrefix,
      returnCookieAsObject: true,
      token,
    })

    const response = NextResponse.redirect(`${baseUrl}/admin/collections/books`)
    response.cookies.delete('google_oauth_state')
    if (authCookie.value) {
      response.cookies.set(authCookie.name, authCookie.value, {
        httpOnly: authCookie.httpOnly,
        path: authCookie.path,
        sameSite:
          authCookie.sameSite === 'Strict'
            ? 'strict'
            : authCookie.sameSite === 'None'
              ? 'none'
              : 'lax',
        secure: authCookie.secure,
        expires: authCookie.expires ? new Date(authCookie.expires) : undefined,
      })
    }
    return response
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Terjadi kesalahan saat login Google.'
    return redirectError(baseUrl, msg)
  }
}
