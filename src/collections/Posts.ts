import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Judul Artikel',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      label: 'Slug',
      required: true,
      unique: true,
    },
    {
      name: 'category',
      type: 'text',
      label: 'Kategori',
      defaultValue: 'Penerbitan',
    },
    {
      name: 'excerpt',
      type: 'textarea',
      label: 'Ringkasan',
    },
    {
      name: 'content',
      type: 'richText',
      label: 'Isi Artikel',
    },
    {
      name: 'publishedAt',
      type: 'date',
      label: 'Tanggal Terbit',
    },
  ],
}
