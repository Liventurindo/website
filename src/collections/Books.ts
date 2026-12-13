import type { CollectionConfig } from 'payload'

export const Books: CollectionConfig = {
  slug: 'books',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'author', 'status'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'externalId',
      type: 'number',
      label: 'ID Spreadsheet',
      admin: { position: 'sidebar' },
    },
    {
      name: 'title',
      type: 'text',
      label: 'Judul Buku',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      label: 'Slug URL',
      required: true,
      unique: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'author',
      type: 'text',
      label: 'Penulis',
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'publishedYear',
          type: 'number',
          label: 'Tahun Terbit',
          defaultValue: 2025,
        },
        {
          name: 'isbn',
          type: 'text',
          label: 'ISBN',
          defaultValue: 'Dalam Proses',
        },
        {
          name: 'genre',
          type: 'text',
          label: 'Genre / Bidang',
        },
      ],
    },
    {
      name: 'synopsis',
      type: 'textarea',
      label: 'Sinopsis',
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Upload Cover (Opsional)',
    },
    {
      name: 'coverUrl',
      type: 'text',
      label: 'URL Cover (Cloudinary / Eksternal)',
    },
    {
      name: 'previewPdfUrl',
      type: 'text',
      label: 'URL Preview PDF (Google Drive / Lainnya)',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'pageCount',
          type: 'number',
          label: 'Jumlah Halaman',
        },
        {
          name: 'dimensions',
          type: 'text',
          label: 'Ukuran',
          defaultValue: 'B5',
        },
        {
          name: 'price',
          type: 'number',
          label: 'Harga (Rp)',
          defaultValue: 0,
        },
        {
          name: 'stock',
          type: 'number',
          label: 'Stok',
        },
      ],
    },
    {
      name: 'status',
      type: 'select',
      label: 'Status',
      defaultValue: 'Tersedia',
      options: [
        { label: 'Tersedia', value: 'Tersedia' },
        { label: 'Dalam Proses', value: 'Dalam Proses' },
        { label: 'Habis', value: 'Habis' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Tampilkan di Beranda',
      defaultValue: true,
      admin: { position: 'sidebar' },
    },
  ],
}
