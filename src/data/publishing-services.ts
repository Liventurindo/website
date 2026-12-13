export interface PublishingServiceCard {
  slug: string
  title: string
  desc: string
  href: string
  cta: string
}

export const PUBLISHING_SERVICES: PublishingServiceCard[] = [
  {
    slug: 'penerbitan-buku',
    title: 'Penerbitan Buku',
    desc: 'Paket terbit ber-ISBN resmi, cetak bukti & KCKR, estimasi proses 3–6 minggu.',
    href: '/layanan-paket-penerbitan#pilihan-paket',
    cta: 'Lihat paket',
  },
  {
    slug: 'percetakan-buku',
    title: 'Percetakan Buku',
    desc: 'Cetak satuan (POD) maupun massal dengan pilihan kertas bookpaper/HVS dan jilid.',
    href: '/layanan-paket-penerbitan#pilihan-paket',
    cta: 'Minta penawaran',
  },
  {
    slug: 'book-chapter',
    title: 'Book Chapter',
    desc: 'Terbitkan tulisan Anda bersama penulis lain dalam buku kolaborasi ber-ISBN.',
    href: '/kontak',
    cta: 'Gabung naskah',
  },
  {
    slug: 'layanan-hki',
    title: 'Layanan HKI',
    desc: 'Pendaftaran Hak Cipta, Software, Merek, Desain Industri, dan Paten resmi DJKI.',
    href: '/layanan-hki#kalkulator-hki',
    cta: 'Hitung biaya',
  },
  {
    slug: 'jasa-editing',
    title: 'Jasa Editing Naskah',
    desc: 'Penyuntingan bahasa, struktur bab, EYD, dan konsistensi gaya ilmiah.',
    href: '/kontak',
    cta: 'Konsultasi',
  },
  {
    slug: 'jasa-layout',
    title: 'Jasa Layout Naskah',
    desc: 'Tata letak isi buku A5/B5/UNESCO sesuai standar penerbitan nasional.',
    href: '/kontak',
    cta: 'Konsultasi',
  },
  {
    slug: 'desain-kover',
    title: 'Desain Kover',
    desc: 'Desain sampul profesional dan siap cetak sesuai genre dan pembaca.',
    href: '/kontak',
    cta: 'Konsultasi',
  },
  {
    slug: 'konversi-kti',
    title: 'Konversi KTI',
    desc: 'Ubah skripsi, tesis, disertasi, atau laporan riset menjadi buku ilmiah.',
    href: '/blog/cara-mengubah-skripsi-menjadi-buku',
    cta: 'Pelajari alur',
  },
  {
    slug: 'jasa-penerjemahan',
    title: 'Jasa Penerjemahan',
    desc: 'Penerjemahan abstrak dan naskah akademik maupun umum (Indonesia–Inggris).',
    href: '/kontak',
    cta: 'Konsultasi',
  },
  {
    slug: 'ghostwriter',
    title: 'Ghostwriter',
    desc: 'Pendampingan penulisan buku atas nama Anda oleh penulis berpengalaman.',
    href: '/kontak',
    cta: 'Konsultasi',
  },
  {
    slug: 'katalog-buku',
    title: 'Katalog Buku',
    desc: 'Jelajahi dan pesan buku akademik terbitan Liventur Indo secara daring.',
    href: '/katalog',
    cta: 'Buka katalog',
  },
]
