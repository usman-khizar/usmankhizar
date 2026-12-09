import type { Metadata } from 'next'
import { ogImages } from '@/lib/og'
import ServiceDetail from '@/components/services/ServiceDetail'
import { servicePages } from '@/lib/service-pages'

const data = servicePages.reputation

export const metadata: Metadata = {
  title: data.title,
  description: data.description,
  openGraph: { images: ogImages, title: `${data.title} | Usman Khizar`, description: data.description, url: `https://usmankhizar.com/services/${data.slug}`, type: 'website' },
  twitter: { card: 'summary_large_image', title: data.title, description: data.description },
  alternates: { canonical: `https://usmankhizar.com/services/${data.slug}` },
}

export default function ReputationManagementPage() {
  return <ServiceDetail data={data} />
}
