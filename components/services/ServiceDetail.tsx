import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageHeroSection from '@/components/sections/PageHeroSection'
import { ServicesVisual } from '@/components/sections/HeroVisuals'
import FaqBlock from '@/components/sections/FaqBlock'
import ContactForm from '@/components/forms/ContactForm'
import PostBody from '@/components/blog/PostBody'
import type { ServicePageData } from '@/lib/service-pages'

const P = { fontFamily: 'var(--font-lora)', fontSize: '1.03rem', color: '#5C5248', lineHeight: 1.8 } as const
const H2 = { fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', marginBottom: '1rem' } as const
const LINK = { color: '#A8432D', textDecoration: 'underline' } as const

/** Shared layout for the newer service pages. Content lives in lib/service-pages.ts. */
export default function ServiceDetail({ data }: { data: ServicePageData }) {
  const url = `https://usmankhizar.com/services/${data.slug}`
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: data.name,
    serviceType: data.name,
    description: data.description,
    url,
    provider: { '@type': 'Person', name: 'Usman Khizar', url: 'https://usmankhizar.com' },
    areaServed: 'Worldwide',
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://usmankhizar.com' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://usmankhizar.com/services' },
      { '@type': 'ListItem', position: 3, name: data.name, item: url },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />
      <main style={{ paddingTop: 64 }}>
        <PageHeroSection
          eyebrow={data.eyebrow}
          title={data.h1}
          subtitle={data.heroText}
          primaryCta={{ text: data.cta, href: '#enquiry' }}
          secondaryCta={{ text: 'What you get', href: '#included' }}
          visualElement={<ServicesVisual />}
        />

        {/* Answer first */}
        <section style={{ backgroundColor: '#FAF8F4', padding: 'clamp(56px, 8vw, 96px) 24px' }}>
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10 items-start">
            <div>
              <h2 className="section-title" style={H2}>{data.whatHeading}</h2>
              {data.what.map((p) => <p key={p} style={{ ...P, marginBottom: '1rem' }}>{p}</p>)}
            </div>
            <aside style={{ background: '#FFFFFF', border: '1px solid #C9BCA8', borderRadius: 16, padding: '1.5rem 1.75rem' }}>
              <h3 style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 700, fontSize: '1.1rem', color: '#1A1A1A', marginBottom: '0.9rem' }}>This is for you if…</h3>
              <ul style={{ display: 'grid', gap: '0.7rem' }}>
                {data.forYou.map((item) => (
                  <li key={item} style={{ display: 'flex', gap: '0.6rem', fontFamily: 'var(--font-dm-sans)', fontSize: '0.98rem', color: '#1A1A1A', lineHeight: 1.5 }}>
                    <span aria-hidden="true" style={{ color: '#C4533A', fontWeight: 700 }}>→</span>{item}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        {/* What's included */}
        <section id="included" style={{ backgroundColor: '#F5F0E8', padding: 'clamp(56px, 8vw, 96px) 24px' }}>
          <div className="max-w-6xl mx-auto">
            <h2 className="section-title" style={H2}>{data.includedHeading}</h2>
            <p style={{ ...P, maxWidth: 720, marginBottom: '2rem' }}>{data.includedIntro}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.included.map((item) => (
                <div key={item.title} style={{ background: '#FFFFFF', border: '1px solid #E2D9CB', borderRadius: 14, padding: '1.4rem 1.5rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 700, fontSize: '1.05rem', color: '#1A1A1A', marginBottom: '0.45rem' }}>{item.title}</h3>
                  <p style={{ ...P, fontSize: '0.95rem', lineHeight: 1.65 }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section style={{ backgroundColor: '#FAF8F4', padding: 'clamp(56px, 8vw, 96px) 24px' }}>
          <div className="max-w-6xl mx-auto">
            <h2 className="section-title" style={H2}>How it works</h2>
            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" style={{ marginTop: '1.5rem' }}>
              {data.process.map((step, i) => (
                <li key={step.title}>
                  <span style={{ display: 'block', fontFamily: 'var(--font-archivo-black)', fontSize: '2rem', color: '#C4533A', lineHeight: 1, marginBottom: '0.6rem' }}>{i + 1}</span>
                  <h3 style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 700, fontSize: '1.05rem', color: '#1A1A1A', marginBottom: '0.4rem' }}>{step.title}</h3>
                  <p style={{ ...P, fontSize: '0.95rem', lineHeight: 1.65 }}>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Extra, page-specific section */}
        <section style={{ backgroundColor: '#FFFFFF', padding: 'clamp(56px, 8vw, 96px) 24px' }}>
          <div className="max-w-4xl mx-auto">
            {data.extraHeading && <h2 className="section-title" style={H2}>{data.extraHeading}</h2>}
            {data.extra?.map((p) => <p key={p} style={{ ...P, marginBottom: '1rem' }}>{p}</p>)}
            {data.extraList && (
              <ul style={{ ...P, listStyle: 'disc', paddingLeft: '1.3rem', display: 'grid', gap: '0.5rem', marginTop: '0.5rem' }}>
                {data.extraList.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            {data.body && <div className="service-body"><PostBody content={data.body} /></div>}
            <p style={{ ...P, marginTop: '1.5rem' }}>
              Related:{' '}
              {data.related.map((r, i) => (
                <span key={r.href}>
                  {i > 0 && ' · '}
                  <Link href={r.href} style={LINK}>{r.label}</Link>
                </span>
              ))}
            </p>
          </div>
        </section>

        {/* Enquiry */}
        <section id="enquiry" style={{ backgroundColor: '#FAF8F4', padding: 'clamp(56px, 8vw, 80px) 24px' }}>
          <div className="max-w-2xl mx-auto">
            <div className="card-base">
              <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', marginBottom: '0.75rem' }}>{data.cta}</h2>
              <p style={{ ...P, fontSize: '0.95rem', marginBottom: '2rem' }}>
                Tell me what you need and I&apos;ll reply within 48 hours with honest thoughts on whether and how I can help.
              </p>
              <ContactForm />
            </div>
          </div>
        </section>

        <FaqBlock items={data.faqs} />
      </main>
      <Footer />
    </>
  )
}
