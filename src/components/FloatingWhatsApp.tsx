import { MessageCircle } from 'lucide-react'

const WHATSAPP_URL =
  'https://wa.me/6281221759136?text=' +
  encodeURIComponent(
    'Halo Liventur Indo, saya ingin konsultasi penerbitan buku, jurnal, atau pengurusan HKI.',
  )

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Konsultasi via WhatsApp Liventur Indo"
      title="Chat WhatsApp Liventur Indo"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#1ebe5d] focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>
  )
}
