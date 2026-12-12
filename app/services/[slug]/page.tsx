import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ogImages } from '@/lib/og'
import ServiceDetail from '@/components/services/ServiceDetail'
import { extraServicePages, getServicePage } from '@/lib/service-content'

export const dynamicParams = false

export function generateStaticParams() {
  return extraServicePages.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const data = getServicePage(slug)
  if (!data) return {}
  const url = `https://usmankhizar.com/services/${data.slug}`
  return {
    title: data.title,
    description: data.description,
    openGraph: { images: ogImages, title: `${data.title} | Usman Khizar`, description: data.description, url, type: 'website' },
    twitter: { card: 'summary_large_image', title: data.title, description: data.description },
    alternates: { canonical: url },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const data = getServicePage(slug)
  if (!data) notFound()
  return <ServiceDetail data={data} />
}
