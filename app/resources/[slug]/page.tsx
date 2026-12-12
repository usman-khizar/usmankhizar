import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ogImages } from '@/lib/og'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FaqBlock from '@/components/sections/FaqBlock'
import ResourceChecklist from '@/components/resources/ResourceChecklist'
import { resourceChecklists, getResource, itemCount } from '@/lib/resources'

export const dynamicParams = false

export function generateStaticParams() {
  return resourceChecklists.map((r) => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const r = getResource(slug)
  if (!r) return {}
  const url = `https://usmankhizar.com/resources/${r.slug}`
  return {
    title: r.title,
    description: r.description,
    openGraph: { images: ogImages, title: `${r.title} | Usman Khizar`, description: r.description, url, type: 'article' },
    twitter: { card: 'summary_large_image', title: r.title, description: r.description },
    alternates: { canonical: url },
  }
}

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const r = getResource(slug)
  if (!r) notFound()
  const others = resourceChecklists.filter((x) => x.slug !== r.slug)
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 64, backgroundColor: '#FAF8F4' }}>
        <div className="check-page">
          <nav className="check-crumbs" aria-label="Breadcrumb">
            <Link href="/resources">Free resources</Link> <span aria-hidden="true">/</span> {r.category}
          </nav>
          <h1 className="section-title">{r.name}</h1>
          <p className="check-intro">
            {r.intro} {itemCount(r)} steps. Tick each one as you go. Your progress stays in this browser, so you can come back later.
          </p>
          <ResourceChecklist data={r} />

          <section className="check-related">
            <h2>Related</h2>
            <ul>
              {r.related.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
            <p>
              Want help with any of these? <Link href="/contact">Book a free call</Link> and we can go through your answers together.
            </p>
          </section>
        </div>
        <FaqBlock items={r.faqs} />
        <section className="check-page check-more">
          <h2>More free checklists</h2>
          <ul>
            {others.map((o) => (
              <li key={o.slug}><Link href={`/resources/${o.slug}`}>{o.name}</Link> <span>{itemCount(o)} steps</span></li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  )
}
