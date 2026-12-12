import type { Metadata } from 'next'
import Link from 'next/link'
import { ogImages } from '@/lib/og'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { resourceChecklists, itemCount } from '@/lib/resources'

const description =
  'Free digital marketing resources: interactive checklists for GoHighLevel setup, SEO, local SEO, AI search, landing pages, email and SMS, and social media, plus free SEO tools and guides.'

export const metadata: Metadata = {
  title: 'Free Digital Marketing Resources and Checklists',
  description,
  openGraph: { images: ogImages, title: 'Free Resources | Usman Khizar', description, url: 'https://usmankhizar.com/resources' },
  alternates: { canonical: 'https://usmankhizar.com/resources' },
}

const tools = [
  { name: 'GEO Readiness Checker', href: '/tools/geo-checker', desc: 'Check whether a page is ready to be cited by AI search.' },
  { name: 'Schema Generator', href: '/tools/schema-generator', desc: 'Make FAQ, Article, and Person structured data without code.' },
  { name: 'Hook Analyser', href: '/tools/hook-analyser', desc: 'Test the opening lines of a LinkedIn post.' },
]

const guides = [
  { name: 'GoHighLevel pricing, explained', href: '/blog/gohighlevel-pricing' },
  { name: 'What is generative engine optimisation?', href: '/blog/what-is-generative-engine-optimization' },
  { name: 'How to rank in ChatGPT', href: '/blog/how-to-rank-in-chatgpt' },
  { name: 'Answer engine optimisation', href: '/blog/answer-engine-optimisation' },
  { name: 'Optimise your LinkedIn profile', href: '/blog/how-to-optimise-linkedin-profile' },
  { name: 'Best off-page SEO checkers', href: '/blog/best-off-page-seo-checker' },
]

export default function ResourcesPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 64, backgroundColor: '#FAF8F4' }}>
        <div className="res-page">
          <p className="res-eyebrow">Free resources</p>
          <h1 className="section-title">Free Digital Marketing Checklists and Tools</h1>
          <p className="res-intro">
            The checklists I use on client work, free to use. Each one is interactive: tick the steps you have done and your progress is saved in your browser. No sign-up needed.
          </p>

          <h2>Checklists</h2>
          <div className="res-grid">
            {resourceChecklists.map((r) => (
              <Link key={r.slug} href={`/resources/${r.slug}`} className="res-card">
                <span className="res-cat">{r.category}</span>
                <strong>{r.name}</strong>
                <span>{r.intro}</span>
                <em>{itemCount(r)} steps →</em>
              </Link>
            ))}
            <Link href="/growth-checklist" className="res-card">
              <span className="res-cat">Whole business</span>
              <strong>The Growth Checklist</strong>
              <span>Brand, website, search, CRM, automation, and social, scored in about ten minutes.</span>
              <em>Open →</em>
            </Link>
          </div>

          <h2>Free tools</h2>
          <div className="res-grid">
            {tools.map((t) => (
              <Link key={t.href} href={t.href} className="res-card">
                <span className="res-cat">Tool</span>
                <strong>{t.name}</strong>
                <span>{t.desc}</span>
                <em>Try it →</em>
              </Link>
            ))}
          </div>

          <h2>Guides</h2>
          <ul className="res-list">
            {guides.map((g) => (
              <li key={g.href}><Link href={g.href}>{g.name}</Link></li>
            ))}
          </ul>

          <div className="res-cta">
            <p>Want someone to do it for you?</p>
            <Link href="/services" className="home-btn">See Services</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
