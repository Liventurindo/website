'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'

export function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState('Penerbitan Buku')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    setFeedback('')

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, service, message }),
      })
      const data = await res.json()
      if (!res.ok) {
        setStatus('error')
        setFeedback(data.message || 'Gagal mengirim pesan. Silakan coba lagi.')
        return
      }
      setStatus('success')
      setFeedback(data.message || 'Pesan Anda berhasil dikirim! Tim kami akan segera menghubungi Anda.')
      setName('')
      setEmail('')
      setPhone('')
      setMessage('')
    } catch {
      setStatus('error')
      setFeedback('Terjadi kesalahan jaringan. Silakan hubungi kami via WhatsApp.')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="font-serif text-2xl font-bold text-slate-900">Kirim Pesan / Naskah</h2>
      <p className="text-sm text-slate-600">
        Isi formulir di bawah ini untuk konsultasi penerbitan atau pemesanan buku.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-slate-700">
            Nama Lengkap *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Dr. Ahmad Fauzi"
            className="min-h-[44px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-[#0f2942] focus:bg-white"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-slate-700">
            Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@universitas.ac.id"
            className="min-h-[44px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-[#0f2942] focus:bg-white"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-semibold text-slate-700">
            Nomor WhatsApp
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0812xxxxxxxx"
            className="min-h-[44px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-[#0f2942] focus:bg-white"
          />
        </div>

        <div>
          <label htmlFor="contact-service" className="mb-1.5 block text-xs font-semibold text-slate-700">
            Layanan
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="min-h-[44px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-[#0f2942] focus:bg-white"
          >
            <option value="Penerbitan Buku">Penerbitan Buku</option>
            <option value="Media Elektronik">Media Elektronik</option>
            <option value="Jurnal Ilmiah">Jurnal Ilmiah</option>
            <option value="Pemesanan Buku">Pemesanan Buku</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-slate-700">
          Pesan / Ringkasan Naskah *
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ceritakan kebutuhan penerbitan atau buku yang ingin dipesan..."
          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-[#0f2942] focus:bg-white"
        />
      </div>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-lg px-4 py-3 text-sm ${
            status === 'success'
              ? 'bg-emerald-50 text-emerald-800'
              : 'bg-rose-50 text-rose-800'
          }`}
        >
          {feedback}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center gap-2 rounded-lg bg-[#0f2942] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#183d61] disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {status === 'submitting' ? 'Mengirim...' : 'Kirim Pesan'}
      </button>
    </form>
  )
}
