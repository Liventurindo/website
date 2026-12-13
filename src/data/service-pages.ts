export type CalculatorMode = 'printing' | 'per-page' | 'package'

export interface ServicePackageTier {
  name: string
  priceLabel: string
  unitPrice: number
  badge?: string
  highlight?: boolean
  desc: string
  features: string[]
}

export interface ServicePageData {
  slug: string
  badge: string
  title: string
  metaTitle: string
  metaDescription: string
  heroHeadline: string
  heroSubheadline: string
  proofPoints: string[]
  calculatorMode: CalculatorMode
  calculatorTitle: string
  calculatorSubtitle: string
  unitLabel?: string
  tiers: ServicePackageTier[]
  deliverables: string[]
  workflow: { step: string; title: string; desc: string }[]
  faqs: { q: string; a: string }[]
}

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: 'percetakan-buku',
    badge: 'Print on Demand & Massal',
    title: 'Percetakan Buku',
    metaTitle: 'Jasa Percetakan Buku Satuan & Massal + Kalkulator Cetak — Liventur Indo',
    metaDescription:
      'Cetak buku akademik dan umum mulai satuan (POD) hingga 1.000 eksemplar dengan pilihan kertas Bookpaper/HVS, jilid kuat, dan harga bertingkat transparan.',
    heroHeadline: 'Cetak Buku Mulai 1 Eksemplar hingga Oplah Massal dengan Kualitas Rapi',
    heroSubheadline:
      'Punya naskah yang sudah siap cetak? Hitung langsung estimasi biaya cetak berdasarkan ukuran, jumlah halaman, jenis kertas, dan oplah — makin banyak cetak, harga per buku makin hemat.',
    proofPoints: [
      'Bisa cetak satuan (Print on Demand) tanpa minimum oplah',
      'Pilihan kertas Bookpaper ringan & HVS putih bersih',
      'Harga bertingkat transparan sesuai ukuran & jumlah halaman',
    ],
    calculatorMode: 'printing',
    calculatorTitle: 'Kalkulator Estimasi Cetak Buku',
    calculatorSubtitle:
      'Atur spesifikasi ukuran, jumlah halaman, jenis kertas, jilid, dan jumlah eksemplar.',
    tiers: [
      {
        name: 'Cetak Satuan / POD (1–24 Eks)',
        priceLabel: 'Mulai Rp28.000 / eks',
        unitPrice: 28000,
        badge: 'Fleksibel',
        desc: 'Ideal untuk cetak bukti dosen, arsip pribadi, atau kebutuhan mendesak tanpa stok menumpuk.',
        features: ['Digital print tajam & presisi', 'Softcover laminasi doff/glossy', 'Jilid lem panas kuat'],
      },
      {
        name: 'Paket Hemat Kampus (50–100 Eks)',
        priceLabel: 'Mulai Rp21.000 / eks',
        unitPrice: 21000,
        badge: 'Paling Diminati',
        highlight: true,
        desc: 'Pilihan utama untuk bahan ajar satu kelas/angkatan atau seminar program studi.',
        features: ['Harga satuan jauh lebih ekonomis', 'Pengecekan file pracetak gratis', 'Opsi halaman berwarna selektif'],
      },
      {
        name: 'Oplah Besar / Offset (250–1.000+ Eks)',
        priceLabel: 'Mulai Rp14.500 / eks',
        unitPrice: 14500,
        badge: 'Skala Institusi',
        desc: 'Untuk pengadaan perpustakaan, penerbitan massal, dan distribusi kampus/instansi.',
        features: ['Cetak offset biaya per buku terendah', 'Opsi Hardcover & pembatas buku', 'Penawaran resmi & faktur instansi'],
      },
    ],
    deliverables: [
      'Pemeriksaan file PDF siap cetak (margin, bleed, resolusi kover) sebelum naik mesin',
      'Cetak isi hitam-putih tajam maupun sisipan halaman berwarna',
      'Kover Art Carton laminasi doff atau glossy dengan lem panas rapi',
      'Pengemasan aman dan pengiriman ke seluruh Indonesia',
    ],
    workflow: [
      { step: '01', title: 'Hitung & Kirim File', desc: 'Simulasikan spesifikasi di kalkulator lalu kirim PDF isi dan kover via WhatsApp.' },
      { step: '02', title: 'Cek Pracetak', desc: 'Tim memeriksa ukuran, margin, dan resolusi agar hasil potong tidak meleset.' },
      { step: '03', title: 'Produksi Cetak', desc: 'Proses cetak dan penjilidan berjalan sesuai jadwal yang disepakati.' },
      { step: '04', title: 'Quality Check & Kirim', desc: 'Buku diperiksa rapi, dikemas aman, dan dikirim lengkap dengan nomor resi.' },
    ],
    faqs: [
      {
        q: 'Berapa minimal jumlah cetak buku di Liventur Indo?',
        a: 'Tidak ada batas minimal. Anda bisa mencetak mulai dari 1 eksemplar (Print on Demand) hingga ribuan eksemplar.',
      },
      {
        q: 'Lebih bagus kertas Bookpaper atau HVS?',
        a: 'Bookpaper (57–60 gsm) berwarna krem lembut dan ringan di tangan, cocok untuk buku ajar teks, monograf, dan novel. HVS (70–80 gsm) berwarna putih terang, cocok untuk buku yang banyak grafik, tabel, atau halaman berwarna.',
      },
      {
        q: 'Apakah biaya kalkulator sudah termasuk ongkos kirim?',
        a: 'Belum. Ongkos kirim dihitung terpisah berdasarkan berat total paket dan alamat tujuan.',
      },
    ],
  },
  {
    slug: 'book-chapter',
    badge: 'Kolaborasi Penulis Ber-ISBN',
    title: 'Book Chapter',
    metaTitle: 'Layanan Book Chapter Kolaborasi Ber-ISBN untuk Dosen & Peneliti — Liventur Indo',
    metaDescription:
      'Terbitkan tulisan Anda bersama penulis lain dalam buku bunga rampai / book chapter ber-ISBN resmi untuk kebutuhan BKD, KUM, dan portofolio akademik.',
    heroHeadline: 'Terbitkan Bab Buku Ber-ISBN Tanpa Harus Menulis Satu Buku Sendiri',
    heroSubheadline:
      'Cocok bagi dosen, peneliti, dan mahasiswa pascasarjana yang ingin menerbitkan karya ilmiah terstruktur dalam satu tema bersama penulis lain secara sah dan terdaftar ISBN.',
    proofPoints: [
      'Cukup tulis 1 bab (±10–15 halaman) sesuai tema klaster',
      'Nama penulis tercantum resmi di daftar isi dan sampul/metadata',
      'Sudah termasuk editing, layout, ISBN resmi, dan e-sertifikat',
    ],
    calculatorMode: 'package',
    calculatorTitle: 'Simulasi Partisipasi Book Chapter',
    calculatorSubtitle: 'Pilih peran kepenulisan dan layanan tambahan yang Anda butuhkan.',
    tiers: [
      {
        name: 'Kontributor Bab (E-Book + Sertifikat)',
        priceLabel: 'Rp250.000',
        unitPrice: 250000,
        badge: 'Praktis',
        desc: 'Cocok untuk dosen/peneliti yang membutuhkan bukti publikasi digital dan sertifikat kontributor.',
        features: ['1 bab penulis (maks. 15 hlm)', 'Editing & layout standar buku', 'ISBN resmi, e-book PDF, & e-sertifikat'],
      },
      {
        name: 'Penulis Aktif (+ Buku Cetak)',
        priceLabel: 'Rp375.000',
        unitPrice: 375000,
        badge: 'Paling Populer',
        highlight: true,
        desc: 'Dapatkan buku fisik cetak untuk arsip pribadi, akreditasi prodi, dan pelaporan BKD.',
        features: ['Semua fasilitas Kontributor', '1 eksemplar buku cetak fisik', 'Pencatatan HKI kolektif (bila tersedia)'],
      },
      {
        name: 'Penulis Pertama / Koordinator Bab',
        priceLabel: 'Rp550.000',
        unitPrice: 550000,
        badge: 'Prioritas',
        desc: 'Posisi Bab 1 / urutan utama plus prioritas penyuntingan dan 2 eksemplar buku cetak.',
        features: ['Urutan Bab 1 atau posisi utama', '2 eksemplar buku cetak', 'Cek similaritas Turnitin sebelum terbit'],
      },
    ],
    deliverables: [
      'Tema buku terkurasi sesuai rumpun ilmu (Hukum, Pendidikan, Ekonomi Syariah, Sosial, dll.)',
      'Editing tata bahasa, layout seragam, dan desain sampul profesional',
      'Pengurusan ISBN resmi Perpustakaan Nasional RI',
      'E-sertifikat kontributor dan salinan digital/cetak sesuai paket',
    ],
    workflow: [
      { step: '01', title: 'Pilih Tema & Peran', desc: 'Tentukan tema klaster book chapter yang sedang dibuka bersama tim editorial.' },
      { step: '02', title: 'Kirim Naskah Bab', desc: 'Kirim naskah 1 bab sesuai panduan panjang dan gaya sitasi.' },
      { step: '03', title: 'Editing & ISBN', desc: 'Naskah seluruh kontributor disatukan, disunting, di-layout, dan diajukan ISBN.' },
      { step: '04', title: 'Terbit & Pengiriman', desc: 'Buku terbit resmi, e-sertifikat dan buku cetak dikirim ke masing-masing penulis.' },
    ],
    faqs: [
      {
        q: 'Berapa panjang naskah untuk satu bab book chapter?',
        a: 'Umumnya 10–15 halaman A4 spasi 1,5 (sekitar 2.500–4.000 kata) termasuk daftar pustaka.',
      },
      {
        q: 'Apakah setiap penulis mendapat buku fisik dan sertifikat?',
        a: 'Ya, sesuai paket yang dipilih. Paket Penulis Aktif dan Penulis Pertama sudah termasuk buku cetak fisik serta e-sertifikat resmi.',
      },
    ],
  },
  {
    slug: 'jasa-editing',
    badge: 'Copyediting & Proofreading',
    title: 'Jasa Editing Naskah',
    metaTitle: 'Jasa Editing & Proofreading Naskah Buku Akademik — Liventur Indo',
    metaDescription:
      'Rapikan ejaan EYD V, struktur kalimat, alur argumen, dan konsistensi sitasi naskah buku Anda bersama editor berpengalaman.',
    heroHeadline: 'Buat Naskah Anda Enak Dibaca, Rapi secara EYD, dan Siap Terbit',
    heroSubheadline:
      'Naskah penelitian atau buku ajar sering kali kaya isi namun masih terasa kaku atau kurang konsisten. Tim editor kami menyempurnakan bahasa tanpa mengubah gagasan asli Anda.',
    proofPoints: [
      'Track Changes aktif sehingga setiap koreksi bisa Anda tinjau',
      'Mengacu pada EYD V, KBBI mutakhir, dan standar buku akademik',
      'Cek konsistensi istilah, tabel, gambar, serta daftar pustaka',
    ],
    calculatorMode: 'per-page',
    calculatorTitle: 'Kalkulator Estimasi Jasa Editing',
    calculatorSubtitle: 'Masukkan jumlah halaman naskah dan pilih tingkat penyuntingan.',
    unitLabel: 'Jumlah Halaman Naskah',
    tiers: [
      {
        name: 'Proofreading (EYD & Typo)',
        priceLabel: 'Rp5.000 / halaman',
        unitPrice: 5000,
        badge: 'Cepat',
        desc: 'Untuk naskah yang sudah matang secara alur, fokus membersihkan typo, tanda baca, dan ejaan.',
        features: ['Koreksi ejaan EYD V & typo', 'Perapihan tanda baca & huruf kapital', 'File bersih + Track Changes'],
      },
      {
        name: 'Copyediting (Bahasa & Kalimat)',
        priceLabel: 'Rp8.500 / halaman',
        unitPrice: 8500,
        badge: 'Paling Diminati',
        highlight: true,
        desc: 'Memperbaiki kalimat bertele-tele, kohesi antarparagraf, dan konsistensi istilah ilmiah.',
        features: ['Semua fitur Proofreading', 'Perbaikan struktur kalimat efektif', 'Konsistensi istilah & format kutipan'],
      },
      {
        name: 'Editing Substantif Akademik',
        priceLabel: 'Rp14.000 / halaman',
        unitPrice: 14000,
        badge: 'Mendalam',
        desc: 'Untuk naskah mentah atau konversi riset yang butuh penataan alur bab dan kejelasan argumen.',
        features: ['Semua fitur Copyediting', 'Review alur bab & transisi antarbagian', 'Catatan saran pengembangan isi'],
      },
    ],
    deliverables: [
      'Dua file Microsoft Word: versi Track Changes (jejak revisi) dan versi bersih',
      'Ringkasan catatan editor mengenai konsistensi istilah dan sistematika',
      'Satu kali putaran revisi lanjutan setelah Anda meninjau hasil suntingan',
    ],
    workflow: [
      { step: '01', title: 'Kirim Contoh Naskah', desc: 'Kirim file Word lengkap untuk dicek jumlah halaman dan tingkat kebutuhan edit.' },
      { step: '02', title: 'Proses Penyuntingan', desc: 'Editor mengerjakan naskah dengan Track Changes selama 5–10 hari kerja.' },
      { step: '03', title: 'Review Penulis', desc: 'Anda meninjau seluruh catatan dan perubahan yang diusulkan editor.' },
      { step: '04', title: 'Finalisasi Naskah', desc: 'Naskah bersih siap masuk ke tahap layout atau pengajuan ISBN.' },
    ],
    faqs: [
      {
        q: 'Apakah editor akan mengubah makna tulisan saya?',
        a: 'Tidak. Seluruh suntingan menggunakan fitur Track Changes di Microsoft Word sehingga Anda memegang kendali penuh untuk menyetujui atau menyesuaikan setiap perubahan.',
      },
      {
        q: 'Berapa lama pengerjaan editing 150 halaman?',
        a: 'Rata-rata 5–10 hari kerja untuk Copyediting/Proofreading, atau bisa memilih layanan Express bila mengejar tenggat.',
      },
    ],
  },
  {
    slug: 'jasa-layout',
    badge: 'Standar Penerbitan Nasional',
    title: 'Jasa Layout Naskah',
    metaTitle: 'Jasa Layout & Tata Letak Buku Siap Cetak (A5, B5, UNESCO) — Liventur Indo',
    metaDescription:
      'Jasa tata letak isi buku profesional sesuai standar Perpusnas dan percetakan: margin simetris, daftar isi otomatis, tabel rapi, hingga file PDF siap cetak.',
    heroHeadline: 'Ubah File Word Berantakan Menjadi Tata Letak Buku Standar Penerbit Nasional',
    heroSubheadline:
      'Tata letak yang nyaman dibaca membedakan buku profesional dari sekadar cetakan dokumen. Kami menata tipografi, margin cermin, header/footer, serta tabel dan gambar hingga siap cetak dan siap ISBN.',
    proofPoints: [
      'Mendukung ukuran standar A5, UNESCO (15,5×23 cm), dan B5',
      'Halaman preliminer lengkap (hak cipta, kata pengantar, daftar isi)',
      'Output PDF resolusi cetak (print-ready) + file sumber rapi',
    ],
    calculatorMode: 'per-page',
    calculatorTitle: 'Kalkulator Estimasi Jasa Layout',
    calculatorSubtitle: 'Hitung perkiraan biaya tata letak berdasarkan jumlah halaman dan kompleksitas isi.',
    unitLabel: 'Estimasi Jumlah Halaman',
    tiers: [
      {
        name: 'Basic Layout (Teks Dominan)',
        priceLabel: 'Rp4.000 / halaman',
        unitPrice: 4000,
        badge: 'Hemat',
        desc: 'Untuk naskah teks murni tanpa banyak tabel, rumus, atau gambar.',
        features: ['Margin cermin & ukuran A5/B5/UNESCO', 'Penomoran Romawi & Arab otomatis', 'PDF siap cetak'],
      },
      {
        name: 'Standard Layout (Buku Akademik)',
        priceLabel: 'Rp6.500 / halaman',
        unitPrice: 6500,
        badge: 'Paling Diminati',
        highlight: true,
        desc: 'Untuk buku ajar, monograf, dan referensi dengan tabel, gambar, serta catatan kaki.',
        features: ['Daftar isi, tabel, & gambar otomatis', 'Running header/footer per bab', 'Penataan tabel & grafik rapi'],
      },
      {
        name: 'Premium Layout (Visual & Box)',
        priceLabel: 'Rp10.000 / halaman',
        unitPrice: 10000,
        badge: 'Eksklusif',
        desc: 'Untuk buku ajar interaktif dengan callout box, ikon tujuan belajar, dan elemen visual khusus.',
        features: ['Desain pembuka bab kustom', 'Box materi, latihan, & infografis ringan', '2 kali putaran revisi layout'],
      },
    ],
    deliverables: [
      'File PDF siap cetak (high-resolution) & PDF versi e-book',
      'Halaman preliminer lengkap sesuai standar ISBN Perpusnas',
      'Revisi tata letak minor setelah pengecekan penulis',
    ],
    workflow: [
      { step: '01', title: 'Pilih Ukuran & Gaya', desc: 'Tentukan ukuran buku (A5/UNESCO/B5) dan referensi gaya halaman.' },
      { step: '02', title: 'Proses Tata Letak', desc: 'Tim layouter menata seluruh isi, tabel, gambar, dan halaman awal.' },
      { step: '03', title: 'Koreksi Dummy PDF', desc: 'Anda memeriksa hasil PDF halaman per halaman dan menandai koreksi.' },
      { step: '04', title: 'Final Siap Cetak', desc: 'File final dikirim dan siap dicetak atau diajukan ISBN.' },
    ],
    faqs: [
      {
        q: 'Apakah jumlah halaman akhir bisa berubah setelah di-layout?',
        a: 'Ya, karena ukuran kertas buku (A5/B5) dan ukuran huruf buku berbeda dari A4 Word, jumlah halaman biasanya bertambah atau berkurang 10–25%.',
      },
      {
        q: 'Apakah halaman preliminer (versi hak cipta, daftar isi) sudah dibuatkan?',
        a: 'Ya, seluruh halaman awal buku sudah disusun rapi sesuai standar penerbitan Indonesia.',
      },
    ],
  },
  {
    slug: 'desain-kover',
    badge: 'Siap Cetak & Mockup 3D',
    title: 'Desain Kover',
    metaTitle: 'Jasa Desain Kover Buku Profesional + Mockup 3D — Liventur Indo',
    metaDescription:
      'Buat sampul buku akademik dan umum yang berwibawa, tajam saat dicetak, lengkap dengan punggung buku (spine) dan mockup 3D promosi.',
    heroHeadline: 'Sampul Buku yang Berwibawa, Mudah Dikenali, dan Siap Naik Cetak',
    heroSubheadline:
      'Pembaca menilai keseriusan sebuah buku dalam beberapa detik pertama. Tim desainer kami merancang sampul yang sesuai genre akademik maupun umum dengan ukuran punggung buku yang presisi.',
    proofPoints: [
      'Desain orisinal menyesuaikan topik & target pembaca buku Anda',
      'Termasuk perhitungan lebar punggung buku (spine) sesuai tebal kertas',
      'Bonus mockup 3D siap pakai untuk promosi media sosial & katalog',
    ],
    calculatorMode: 'package',
    calculatorTitle: 'Kalkulator Paket Desain Kover',
    calculatorSubtitle: 'Pilih cakupan desain sampul yang Anda butuhkan.',
    tiers: [
      {
        name: 'Basic (Kover Depan / E-Book)',
        priceLabel: 'Rp150.000',
        unitPrice: 150000,
        badge: 'Digital',
        desc: 'Cocok untuk publikasi e-book atau kebutuhan pratinjau katalog digital.',
        features: ['1 konsep desain kover depan', '2 kali revisi minor', 'File JPG/PNG resolusi tinggi'],
      },
      {
        name: 'Standard (Full Cover Siap Cetak)',
        priceLabel: 'Rp250.000',
        unitPrice: 250000,
        badge: 'Paling Diminati',
        highlight: true,
        desc: 'Sampul depan, punggung buku (spine), dan sampul belakang dengan sinopsis & ruang barcode ISBN.',
        features: ['Full cover (depan + spine + belakang)', '2 konsep awal + 3 kali revisi', 'PDF CMYK siap cetak + mockup 3D'],
      },
      {
        name: 'Premium (Eksklusif + File Sumber)',
        priceLabel: 'Rp400.000',
        unitPrice: 400000,
        badge: 'Lengkap',
        desc: 'Untuk buku utama institusi atau penulis yang membutuhkan file master editable.',
        features: ['Semua fitur Standard', 'Ilustrasi / komposisi visual kustom', 'File sumber (AI/PSD/CDR) + banner promosi'],
      },
    ],
    deliverables: [
      'File PDF CMYK resolusi cetak (300 dpi) lengkap dengan area bleed',
      'Penempatan judul, nama penulis, sinopsis belakang, dan kotak barcode ISBN',
      'File gambar JPG/PNG dan mockup 3D untuk kebutuhan promosi',
    ],
    workflow: [
      { step: '01', title: 'Isi Brief Singkat', desc: 'Kirim judul, subjudul, nama penulis, sinopsis, dan nuansa warna yang disukai.' },
      { step: '02', title: 'Pembuatan Konsep', desc: 'Desainer menyiapkan konsep kover dalam 2–4 hari kerja.' },
      { step: '03', title: 'Revisi & Penyesuaian', desc: 'Penyempurnaan tipografi, warna, dan ukuran punggung buku.' },
      { step: '04', title: 'Serah Terima File', desc: 'File siap cetak dan mockup 3D dikirimkan ke Anda.' },
    ],
    faqs: [
      {
        q: 'Kapan lebar punggung buku (spine) dihitung?',
        a: 'Setelah naskah selesai di-layout sehingga jumlah halaman dan jenis kertasnya sudah pasti.',
      },
      {
        q: 'Apakah saya mendapatkan gambar mockup 3D untuk promosi?',
        a: 'Ya, paket Standard dan Premium sudah menyertakan mockup 3D siap posting.',
      },
    ],
  },
  {
    slug: 'konversi-kti',
    badge: 'Skripsi · Tesis · Disertasi',
    title: 'Konversi KTI',
    metaTitle: 'Jasa Konversi Skripsi, Tesis & Disertasi Menjadi Buku Ber-ISBN — Liventur Indo',
    metaDescription:
      'Ubah karya tulis ilmiah (skripsi, tesis, disertasi, laporan penelitian) menjadi buku monograf atau buku referensi ber-ISBN yang siap dibaca luas.',
    heroHeadline: 'Jangan Biarkan Skripsi, Tesis, atau Disertasi Berhenti di Rak Perpustakaan',
    heroSubheadline:
      'Kami membantu merombak struktur laporan penelitian yang kaku menjadi buku monograf atau referensi ilmiah ber-ISBN — enak dibaca publik sekaligus bernilai untuk portofolio akademik dan BKD.',
    proofPoints: [
      'Menghilangkan format laporan kaku (rumusan masalah bernomor, uji mentah)',
      'Menyusun ulang judul dan subbab agar lebih komunikatif dan tematis',
      'Tersedia opsi paket lengkap hingga ISBN, HKI, dan cetak bukti',
    ],
    calculatorMode: 'package',
    calculatorTitle: 'Kalkulator Paket Konversi KTI',
    calculatorSubtitle: 'Pilih kedalaman konversi naskah sesuai kondisi karya ilmiah Anda.',
    tiers: [
      {
        name: 'Basic Convert (Penyesuaian Struktur)',
        priceLabel: 'Rp750.000',
        unitPrice: 750000,
        badge: 'Siap Terbit',
        desc: 'Untuk KTI yang sudah rapi dan hanya perlu diadaptasi susunan bab serta di-layout menjadi buku.',
        features: ['Adaptasi bab laporan menjadi bab buku', 'Layout standar + desain sampul', 'Pengurusan ISBN + 2 eks cetak bukti'],
      },
      {
        name: 'Standard Convert (+ Editing Ilmiah)',
        priceLabel: 'Rp1.250.000',
        unitPrice: 1250000,
        badge: 'Paling Diminati',
        highlight: true,
        desc: 'Paling cocok untuk tesis/disertasi agar gaya bahasanya mengalir seperti buku referensi.',
        features: ['Semua fitur Basic Convert', 'Copyediting bahasa & perapihan sitasi', '5 eksemplar cetak + katalog digital'],
      },
      {
        name: 'Premium Convert (Rewrite + HKI)',
        priceLabel: 'Rp1.950.000',
        unitPrice: 1950000,
        badge: 'Terlengkap',
        desc: 'Pengembangan narasi bab, cek kesamaan, HKI resmi DJKI, hingga cetak bukti 5 eksemplar.',
        features: ['Semua fitur Standard Convert', 'Rewrite pengantar & transisi bab', 'Pendampingan Hak Cipta (HKI) DJKI'],
      },
    ],
    deliverables: [
      'Naskah buku berstruktur baru (bukan lagi Bab I Pendahuluan s.d. Bab V Penutup ala skripsi)',
      'Judul buku yang lebih menarik bagi pembaca luas namun tetap akurat secara ilmiah',
      'ISBN resmi Perpusnas RI, desain sampul, tata letak, dan cetak bukti sesuai paket',
    ],
    workflow: [
      { step: '01', title: 'Kirim File KTI', desc: 'Kirim draf skripsi, tesis, disertasi, atau laporan riset (format Word/DOCX).' },
      { step: '02', title: 'Pemetaan Ulang Bab', desc: 'Editor merancang kerangka bab baru dan judul buku yang lebih komunikatif.' },
      { step: '03', title: 'Editing, Layout & Kover', desc: 'Proses penyuntingan bahasa buku, penataan halaman, dan desain sampul.' },
      { step: '04', title: 'ISBN, HKI & Terbit', desc: 'Pengurusan ISBN/HKI hingga buku tercetak dan masuk katalog Liventur Indo.' },
    ],
    faqs: [
      {
        q: 'Apakah skripsi atau tesis boleh langsung dicetak tanpa diubah formatnya?',
        a: 'Sebaiknya disesuaikan terlebih dahulu. Buku ber-ISBN yang baik menghilangkan bagian administratif laporan (seperti rumusan masalah bernomor atau lampiran kuesioner mentah) agar lebih bernilai di mata pembaca dan tim penilai akademik.',
      },
      {
        q: 'Apakah buku hasil konversi KTI bisa didaftarkan HKI juga?',
        a: 'Bisa. Anda dapat memilih paket Premium Convert atau menambahkan layanan HKI secara terpisah.',
      },
    ],
  },
  {
    slug: 'jasa-penerjemahan',
    badge: 'Akademik & Umum',
    title: 'Jasa Penerjemahan',
    metaTitle: 'Jasa Penerjemahan Artikel Jurnal, Abstrak & Buku Akademik — Liventur Indo',
    metaDescription:
      'Layanan penerjemahan naskah ilmiah, abstrak, artikel jurnal Scopus, dan buku Indonesia–Inggris dengan akurasi terminologi akademik.',
    heroHeadline: 'Terjemahkan Artikel Jurnal & Buku Akademik Anda Tanpa Kehilangan Makna Ilmiah',
    heroSubheadline:
      'Penerjemahan otomatis sering merusak istilah teknis hukum, ekonomi, dan pendidikan. Tim penerjemah kami menerjemahkan secara manual dengan menjaga akurasi terminologi bidang ilmu Anda.',
    proofPoints: [
      'Penerjemahan manual berbasis konteks akademik (bukan terjemahan mesin mentah)',
      'Mendukung abstrak, full paper jurnal, hingga buku referensi',
      'Tersedia opsi paket proofreading native/akademik untuk target Scopus',
    ],
    calculatorMode: 'per-page',
    calculatorTitle: 'Kalkulator Jasa Penerjemahan',
    calculatorSubtitle: 'Hitung estimasi biaya berdasarkan jumlah halaman dan tingkat layanan.',
    unitLabel: 'Jumlah Halaman Sumber',
    tiers: [
      {
        name: 'Terjemahan Reguler (Umum / Abstrak)',
        priceLabel: 'Rp35.000 / halaman',
        unitPrice: 35000,
        badge: 'Cepat',
        desc: 'Untuk dokumen umum, profil, abstrak, atau bahan bacaan ringan Indonesia–Inggris.',
        features: ['Penerjemahan manual akurat', 'Penjagaan format paragraf asli', '1 kali revisi istilah'],
      },
      {
        name: 'Terjemahan Akademik (Jurnal / Buku)',
        priceLabel: 'Rp55.000 / halaman',
        unitPrice: 55000,
        badge: 'Paling Diminati',
        highlight: true,
        desc: 'Untuk artikel SINTA/Scopus, tesis, dan buku ilmiah yang menuntut ketepatan istilah disiplin ilmu.',
        features: ['Penerjemah bidang akademik', 'Penyesuaian gaya penulisan ilmiah', 'Penjagaan sitasi & tabel/gambar'],
      },
      {
        name: 'Akademik + Proofreading Lanjutan',
        priceLabel: 'Rp85.000 / halaman',
        unitPrice: 85000,
        badge: 'Siap Submit Scopus',
        desc: 'Terjemahan plus penyuntingan alur bahasa Inggris akademik agar siap masuk reviewer internasional.',
        features: ['Semua fitur Terjemahan Akademik', 'Polish gaya akademik internasional', 'Siap lampiran submit jurnal'],
      },
    ],
    deliverables: [
      'Dokumen hasil terjemahan rapi (DOCX) mengikuti struktur tabel dan subbab asli',
      'Konsistensi glosarium istilah teknis sepanjang naskah',
      'Satu kali putaran revisi penyesuaian istilah atas masukan penulis',
    ],
    workflow: [
      { step: '01', title: 'Kirim Dokumen', desc: 'Kirim file Word/PDF dan beri tahu arah bahasa (ID→EN atau EN→ID).' },
      { step: '02', title: 'Hitung Halaman Standar', desc: 'Tim mengonfirmasi jumlah halaman/kata standar serta jadwal selesai.' },
      { step: '03', title: 'Terjemah & Review', desc: 'Penerjemah mengerjakan naskah dan melakukan pengecekan terminologi.' },
      { step: '04', title: 'Serah Terima', desc: 'Dokumen dikirim dan siap disubmit ke jurnal atau dicetak.' },
    ],
    faqs: [
      {
        q: 'Bagaimana cara menghitung satu halaman terjemahan?',
        a: 'Standar penghitungan umumnya mengacu pada format A4, huruf Times New Roman 12 pt, spasi 1,5 (sekitar 250–300 kata per halaman hasil).',
      },
      {
        q: 'Apakah kerahasiaan naskah penelitian dijaga?',
        a: 'Ya, naskah penelitian yang belum terbit dijaga kerahasiaannya dan tidak dibagikan kepada pihak luar.',
      },
    ],
  },
  {
    slug: 'ghostwriter',
    badge: '100% Rahasia (NDA) & Hak Milik Anda',
    title: 'Ghostwriter',
    metaTitle: 'Jasa Ghostwriter Penulisan Buku Profesional (NDA & Hak Cipta Penuh) — Liventur Indo',
    metaDescription:
      'Punya gagasan buku atau materi kuliah tetapi tidak punya waktu menulis? Gunakan jasa ghostwriter profesional dengan perjanjian kerahasiaan (NDA) dan hak cipta penuh.',
    heroHeadline: 'Punya Gagasan Buku Berkualitas tetapi Terbentur Waktu? Kami Bantu Menuliskannya',
    heroSubheadline:
      'Dari catatan wawancara, rekaman kuliah, hingga kerangka materi — penulis profesional kami menyusunnya menjadi buku utuh dengan gaya bahasa Anda sendiri, dilindungi NDA dan hak cipta 100% milik Anda.',
    proofPoints: [
      'Kerahasiaan dijamin perjanjian tertulis (NDA) — nama penulis sepenuhnya milik Anda',
      'Penulisan bertahap per bab sehingga Anda bisa meninjau progres',
      'Cocok untuk buku biografi, panduan praktis, hingga buku referensi profesional',
    ],
    calculatorMode: 'package',
    calculatorTitle: 'Simulasi Paket Jasa Ghostwriter',
    calculatorSubtitle: 'Pilih ruang lingkup penulisan sesuai ketersediaan bahan awal Anda.',
    tiers: [
      {
        name: 'Pengembangan Draf (±100 Hlm)',
        priceLabel: 'Mulai Rp4.500.000',
        unitPrice: 4500000,
        badge: 'Materi Sudah Ada',
        desc: 'Anda sudah memiliki catatan kuliah, slide, atau rekaman yang tinggal dirangkai menjadi buku.',
        features: ['Penyusunan kerangka & 100 hlm naskah', '2 sesi wawancara klarifikasi', 'NDA + revisi per bab'],
      },
      {
        name: 'Penulisan Buku Utuh (±150 Hlm)',
        priceLabel: 'Mulai Rp7.500.000',
        unitPrice: 7500000,
        badge: 'Paling Diminati',
        highlight: true,
        desc: 'Penulisan penuh dari riset literatur/wawancara hingga naskah matang siap masuk tahap penerbitan.',
        features: ['Riset bahan & penulisan ±150 hlm', '4 sesi wawancara terstruktur', 'Termasuk editing & siap layout'],
      },
      {
        name: 'Paket Eksekutif (Tulis + Terbit ISBN)',
        priceLabel: 'Mulai Rp9.500.000',
        unitPrice: 9500000,
        badge: 'Terima Jadi',
        desc: 'Solusi ujung ke ujung: mulai dari penulisan, editing, layout, kover, ISBN, hingga cetak bukti.',
        features: ['Penulisan penuh ±150–180 hlm', 'Desain sampul, layout, & ISBN resmi', '10 eksemplar cetak + HKI DJKI'],
      },
    ],
    deliverables: [
      'Perjanjian kerahasiaan (NDA) dan pengalihan hak penuh ke nama Anda',
      'Kerangka daftar isi disepakati sebelum penulisan bab dimulai',
      'Laporan progres dan pengiriman naskah bertahap per 2–3 bab untuk ditinjau',
    ],
    workflow: [
      { step: '01', title: 'Diskusi Ide & NDA', desc: 'Menyepakati tema, target pembaca, gaya bahasa, dan penandatanganan NDA.' },
      { step: '02', title: 'Wawancara & Kerangka', desc: 'Pengumpulan bahan lewat wawancara atau materi yang Anda miliki.' },
      { step: '03', title: 'Penulisan Bertahap', desc: 'Pengiriman draf per klaster bab untuk dikomentari dan disempurnakan.' },
      { step: '04', title: 'Finalisasi / Terbit', desc: 'Serah terima naskah penuh atau lanjut ke penerbitan ber-ISBN.' },
    ],
    faqs: [
      {
        q: 'Apakah nama ghostwriter dicantumkan di buku?',
        a: 'Tidak. Dengan perjanjian NDA dan ghostwriting, nama penulis yang tercantum di sampul dan metadata ISBN adalah sepenuhnya nama Anda.',
      },
      {
        q: 'Bagaimana jika saya hanya punya rekaman suara atau slide materi?',
        a: 'Tidak masalah. Tim kami akan mewawancarai Anda secara terstruktur dan mengolah rekaman/slide tersebut menjadi naskah buku yang utuh.',
      },
    ],
  },
]

export function getServicePageBySlug(slug: string): ServicePageData | undefined {
  return SERVICE_PAGES.find((s) => s.slug === slug)
}
