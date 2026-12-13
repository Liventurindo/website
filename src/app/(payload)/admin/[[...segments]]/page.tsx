import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { RootPage, generatePageMetadata } from '@payloadcms/next/views'
import { AdminLoginView } from '@/components/AdminLoginView'
import { importMap } from '../importMap.js'

type Args = {
  params: Promise<{
    segments: string[]
  }>
  searchParams: Promise<{
    [key: string]: string | string[]
  }>
}

export const generateMetadata = async ({ params, searchParams }: Args): Promise<Metadata> => {
  const { segments } = await params
  if (segments?.[0] === 'login') {
    return { title: 'Masuk — Liventur Indo CMS' }
  }
  return generatePageMetadata({ config, params, searchParams })
}

const Page = async ({ params, searchParams }: Args) => {
  const { segments } = await params
  if (!segments || segments.length === 0) {
    redirect('/admin/collections/books')
  }

  if (segments[0] === 'login') {
    if (process.env.DATABASE_URI) {
      const payload = await getPayload({ config })
      const { user } = await payload.auth({ headers: await headers() })
      if (user) {
        redirect('/admin/collections/books')
      }
    }
    return <AdminLoginView />
  }

  return RootPage({ config, params, searchParams, importMap })
}

export default Page
