import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const name = String(body.name ?? '').trim()
    const email = String(body.email ?? '').trim()
    const phone = String(body.phone ?? '').trim()
    const service = String(body.service ?? 'Penerbitan Buku').trim()
    const message = String(body.message ?? '').trim()

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, message: 'Nama, email, dan pesan wajib diisi.' },
        { status: 400 },
      )
    }

    if (process.env.DATABASE_URI) {
      const payload = await getPayload({ config })
      await payload.create({
        collection: 'inquiries',
        data: {
          name,
          email,
          phone,
          service: service as
            | 'Penerbitan Buku'
            | 'Media Elektronik'
            | 'Jurnal Ilmiah'
            | 'Pemesanan Buku'
            | 'Lainnya',
          message,
        },
      })
    }

    return NextResponse.json({
      ok: true,
      message: 'Terima kasih! Pesan Anda telah diterima oleh tim Liventur Indo.',
    })
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Gagal memproses permintaan.'
    return NextResponse.json({ ok: false, message: msg }, { status: 500 })
  }
}
