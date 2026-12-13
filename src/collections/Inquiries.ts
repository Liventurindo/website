import type { CollectionConfig } from 'payload'

export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'service', 'createdAt'],
  },
  access: {
    create: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Nama Lengkap',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      label: 'Email',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      label: 'Nomor WhatsApp / Telepon',
    },
    {
      name: 'service',
      type: 'select',
      label: 'Layanan yang Diminati',
      defaultValue: 'Penerbitan Buku',
      options: [
        { label: 'Penerbitan Buku', value: 'Penerbitan Buku' },
        { label: 'Media Elektronik', value: 'Media Elektronik' },
        { label: 'Jurnal Ilmiah', value: 'Jurnal Ilmiah' },
        { label: 'Pemesanan Buku', value: 'Pemesanan Buku' },
        { label: 'Lainnya', value: 'Lainnya' },
      ],
    },
    {
      name: 'message',
      type: 'textarea',
      label: 'Pesan / Detail Naskah',
      required: true,
    },
  ],
}
