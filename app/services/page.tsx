import FaqBlock from '@/components/sections/FaqBlock'
import { servicesFaqs } from '@/lib/faqs'
import type { Metadata } from 'next'
import { ogImages } from '@/lib/og'
import ContactForm from '@/components/forms/ContactForm'
import Link from 'next/link'
import { serviceMenu } from '@/lib/service-menu'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import EmailCapture from '@/components/sections/EmailCapture'
import PageHeroSection from '@/components/sections/PageHeroSection'
import PillTag from '@/components/ui/PillTag'
import { ServicesVisual } from '@/components/sections/HeroVisuals'

const description =
  'Marketing services from Usman Khizar: SEO and AI search, website design, GoHighLevel CRM setup, AI automation, reputation management, and LinkedIn growth. Hire one service or a fractional marketer for all of it.'

export const metadata: Metadata = {
  title: 'Marketing Services: SEO, Websites, CRM, and Automation',
  description,
  openGraph: {
    images: ogImages,
    title: 'Marketing Services: SEO, Websites, CRM, and Automation | Usman Khizar',
    description,
    url: 'https://usmankhizar.com/services',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marketing Services: SEO, Websites, CRM, and Automation | Usman Khizar',
    description: 'SEO and AI search, websites, GoHighLevel CRM, AI automation, reputation management, and LinkedIn growth.',
  },
  alternates: { canonical: 'https://usmankhizar.com/services' },
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  provider: { '@type': 'Person', name: 'Usman Khizar' },
  serviceType: 'Full-stack marketing: SEO, GEO, AEO, website design, CRM setup, AI automation, reputation management, LinkedIn growth',
  description,
  url: 'https://usmankhizar.com/services',
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://usmankhizar.com' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://usmankhizar.com/services' },
  ],
}

const linkStyle = { color: '#C4533A', textDecoration: 'none' } as const
const bodyText = { fontFamily: 'var(--font-lora)', fontSize: '1.05rem', color: '#5C5248', lineHeight: 1.75 } as const
const listItem = { display: 'flex', gap: '0.75rem', fontFamily: 'var(--font-dm-sans)', color: '#5C5248', fontSize: '0.95rem' } as const

const allServices = [
  { group: 'Get found', title: 'SEO Consulting', href: '/services/seo-consulting', body: 'Technical fixes, content, and authority that grow organic traffic from Google.' },
  { group: 'Get found', title: 'GEO: AI Search Visibility', href: '/services/geo-consulting', body: 'Get your brand cited and recommended in ChatGPT, Perplexity, and AI Overviews.' },
  { group: 'Get found', title: 'AEO: Answer Engine Optimisation', href: '/services/aeo-consulting', body: 'Win featured snippets and direct answers for the questions buyers ask.' },
  { group: 'Get found', title: 'LinkedIn Growth', href: '#linkedin', body: 'A profile and content system that brings the right people to you.' },
  { group: 'Convert and keep', title: 'Website Design and Development', href: '/services/website-design', body: 'Fast, mobile-first websites built to rank and turn visitors into leads.' },
  { group: 'Convert and keep', title: 'GoHighLevel Expert', href: '/services/gohighlevel-expert', body: 'CRM, pipelines, calendars, and follow-up workflows set up properly.' },
  { group: 'Convert and keep', title: 'AI Automation', href: '/services/ai-automation', body: 'Automations that follow up leads, build reports, and save your team hours.' },
  { group: 'Convert and keep', title: 'Online Reputation Management', href: '/services/reputation-management', body: 'More genuine reviews, professional replies, and a search result you are proud of.' },
]

const specialistSeo = [
  { label: 'Local SEO', href: '/local-seo-specialist' },
  { label: 'Ecommerce SEO', href: '/services/ecommerce-seo' },
  { label: 'SaaS SEO', href: '/services/saas-seo' },
  { label: 'Link building', href: '/services/link-building' },
  { label: 'Search Atlas specialist', href: '/search-atlas-seo-specialist' },
]

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />
      <main style={{ paddingTop: 64 }}>
        <PageHeroSection
          eyebrow="Services"
          title="Marketing Services That Bring Customers, Not Just Traffic"
          subtitle="I help businesses get found on Google and in AI search, then turn that attention into customers with a better website, a CRM that follows up, and automations that save time. Hire me for one service, or as your fractional marketer for all of it."
          primaryCta={{ text: 'See All Services', href: '#all-services' }}
          secondaryCta={{ text: 'Book a Free Call', href: '#enquiry' }}
          visualElement={<ServicesVisual />}
        />

        {/* Overview of every service */}
        <section id="all-services" style={{ backgroundColor: '#FAF8F4', padding: 'clamp(60px, 8vw, 100px) 24px' }}>
          <div className="max-w-6xl mx-auto">
            <h2 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', marginBottom: '1rem' }}>
              Every Service, in One Place
            </h2>
            <p style={{ ...bodyText, marginBottom: '2.5rem', maxWidth: 760 }}>
              Most businesses don't need more marketing. They need the pieces to work together. I cover both halves: getting found by the right people, and making sure those people become customers.
            </p>
            {['Get found', 'Convert and keep'].map((group) => (
              <div key={group} style={{ marginBottom: '2.5rem' }}>
                <p style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 600, fontSize: '0.8rem', color: '#C4533A', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                  {group}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {allServices.filter((s) => s.group === group).map((s) => (
                    <Link key={s.href} href={s.href} className="card-base" style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none' }}>
                      <h3 style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 700, fontSize: '1.05rem', color: '#1A1A1A', marginBottom: '0.5rem' }}>{s.title}</h3>
                      <p style={{ fontFamily: 'var(--font-lora)', fontSize: '0.93rem', color: '#5C5248', lineHeight: 1.6, marginBottom: '0.9rem', flex: 1 }}>{s.body}</p>
                      <span style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 600, fontSize: '0.88rem', color: '#C4533A' }}>See the service →</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.95rem', color: '#5C5248' }}>
              Specialist SEO:{' '}
              {specialistSeo.map((s, i) => (
                <span key={s.href}>
                  <Link href={s.href} style={linkStyle}>{s.label}</Link>
                  {i < specialistSeo.length - 1 ? ' · ' : ''}
                </span>
              ))}
            </p>
          </div>
        </section>

        <section id="automation-services" style={{ backgroundColor: '#F5F0E8', padding: 'clamp(60px, 8vw, 100px) 24px' }}>
          <div className="max-w-6xl mx-auto">
            <h2 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', marginBottom: '1rem' }}>
              AI, Automation, GoHighLevel, and CRM Services
            </h2>
            <p style={{ ...bodyText, marginBottom: '2.5rem', maxWidth: 760 }}>
              Each of these has its own page explaining what is included, what it costs to run, and how I work. Start with the one closest to your problem.
            </p>
            <div className="service-menu-grid">
              {serviceMenu.map((g) => (
                <div key={g.title}>
                  <h3>{g.title}</h3>
                  <ul>
                    {g.links.map((l) => (
                      <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.95rem', color: '#5C5248', marginTop: '2rem' }}>
              Comparing costs? Read the <Link href="/blog/gohighlevel-pricing" style={linkStyle}>GoHighLevel pricing guide</Link> or use the free <Link href="/resources/gohighlevel-setup-checklist" style={linkStyle}>GoHighLevel setup checklist</Link>.
            </p>
          </div>
        </section>

        {/* Search: SEO, GEO, AEO */}
        <section id="seo" style={{ backgroundColor: '#F5F0E8', padding: 'clamp(60px, 8vw, 100px) 24px' }}>
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <div style={{ flex: 1 }}>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['SEO', 'GEO', 'AEO'].map((t) => <PillTag key={t}>{t}</PillTag>)}
                </div>
                <h2 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', marginBottom: '1.25rem' }}>
                  SEO and AI Search
                </h2>
                <p style={{ ...bodyText, marginBottom: '2rem' }}>
                  Your buyers now search in two places: Google, and AI assistants like ChatGPT. I make sure you show up in both. The foundations are the same: a site search engines can crawl, pages that answer real questions clearly, and a brand other trusted sites talk about.
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                  {[
                    { key: 'seo', body: <>Rank on Google with <Link href="/services/seo-consulting/technical-seo" style={linkStyle}>technical SEO</Link>, <Link href="/services/seo-consulting/on-page-seo" style={linkStyle}>on-page optimisation</Link>, and <Link href="/services/seo-consulting/authority-building" style={linkStyle}>authority building</Link></> },
                    { key: 'geo', body: <>Get cited and recommended by ChatGPT, Perplexity, and Google's AI Overviews (<Link href="/services/geo-consulting" style={linkStyle}>GEO</Link>)</> },
                    { key: 'aeo', body: <>Appear in <Link href="/services/aeo-consulting/featured-snippet-optimisation" style={linkStyle}>featured snippets</Link> and direct answers (AEO)</> },
                    { key: 'parasite', body: 'Rank faster by publishing on trusted platforms like LinkedIn, Medium, and YouTube' },
                  ].map((item) => (
                    <li key={item.key} style={listItem}>
                      <span style={{ color: '#C4533A', flexShrink: 0 }}>→</span> <span>{item.body}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/services/seo-consulting" className="btn-primary w-full sm:w-auto">SEO Consulting</Link>
                  <Link href="/services/geo-consulting" className="btn-secondary w-full sm:w-auto">GEO Consulting</Link>
                  <Link href="/services/aeo-consulting" className="btn-secondary w-full sm:w-auto">AEO Consulting</Link>
                </div>
              </div>
              <div
                style={{
                  flex: '0 0 40%',
                  background: '#FFFFFF',
                  border: '1px solid #C9BCA8',
                  borderRadius: 16,
                  padding: 32,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, backgroundColor: '#C4533A' }} />
                <p style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 600, fontSize: '0.75rem', color: '#5C5248', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.5rem' }}>
                  What you get
                </p>
                {[
                  { label: 'Technical SEO audit', href: '/services/seo-consulting/technical-seo', desc: 'Crawling, indexing, speed, and Core Web Vitals, with fixes in priority order' },
                  { label: 'Content strategy', href: '/services/seo-consulting/content-strategy', desc: 'A keyword and topic plan tied to what you sell' },
                  { label: 'AI search check', href: '/services/geo-consulting', desc: 'Where ChatGPT and AI Overviews mention you, and where they mention competitors instead' },
                  { label: 'Monthly reporting', href: null, desc: 'Plain-English progress on rankings, AI citations, and leads' },
                ].map((item) => (
                  <div key={item.label} style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid #F5F0E8' }}>
                    <p style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 600, fontSize: '0.9rem', color: '#1A1A1A', marginBottom: '0.2rem' }}>
                      {item.href ? <Link href={item.href} style={{ color: '#1A1A1A', textDecoration: 'none' }}>{item.label}</Link> : item.label}
                    </p>
                    <p style={{ fontFamily: 'var(--font-lora)', fontSize: '0.85rem', color: '#5C5248' }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Marketing systems: websites, CRM, automation, reputation */}
        <section id="systems" style={{ backgroundColor: '#FAF8F4', padding: 'clamp(60px, 8vw, 100px) 24px' }}>
          <div className="max-w-6xl mx-auto">
            <PillTag className="mb-6">Marketing Systems</PillTag>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', marginBottom: '1rem' }}>
              Websites, CRM, Automation, and Reputation
            </h2>
            <p style={{ ...bodyText, marginBottom: '2rem', maxWidth: 760 }}>
              Traffic is wasted if the website doesn't convert, leads wait days for a reply, or your reviews put people off. These four services fix what happens after someone finds you.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { title: 'Website Design and Development', href: '/services/website-design', body: 'A fast, mobile-first website with clear offers, strong calls to action, and SEO built in from the start.', bestFor: 'Businesses whose site looks dated, loads slowly, or brings visits but no enquiries.' },
                { title: 'GoHighLevel Expert', href: '/services/gohighlevel-expert', body: 'GoHighLevel set up around how you actually sell: pipelines, calendars, forms, funnels, and automatic follow-up by SMS and email.', bestFor: 'Teams losing leads in inboxes and spreadsheets, and agencies building snapshots.' },
                { title: 'AI Automation', href: '/services/ai-automation', body: 'Workflows in n8n, Make, or Zapier, with AI where it helps: lead follow-up, reporting, research, and content drafts, with human checks.', bestFor: 'Teams spending hours a week on repeat tasks.' },
                { title: 'Online Reputation Management', href: '/services/reputation-management', body: 'A simple system to ask every customer for a review, reply to every review, and improve what people see when they search your name.', bestFor: 'Local and service businesses where reviews decide who gets the call.' },
              ].map((s) => (
                <Link key={s.href} href={s.href} className="card-base" style={{ display: 'block', textDecoration: 'none' }}>
                  <h3 style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 700, fontSize: '1.1rem', color: '#1A1A1A', marginBottom: '0.4rem' }}>{s.title}</h3>
                  <p style={{ fontFamily: 'var(--font-lora)', fontSize: '0.95rem', color: '#5C5248', lineHeight: 1.6, marginBottom: '0.6rem' }}>{s.body}</p>
                  <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.88rem', color: '#1A1A1A', lineHeight: 1.55, marginBottom: '0.75rem' }}>
                    <strong>Best for:</strong> {s.bestFor}
                  </p>
                  <span style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 600, fontSize: '0.88rem', color: '#C4533A' }}>See the service →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* LinkedIn */}
        <section id="linkedin" style={{ backgroundColor: '#F5F0E8', padding: 'clamp(60px, 8vw, 100px) 24px' }}>
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row-reverse gap-12 items-start">
              <div style={{ flex: 1 }}>
                <PillTag className="mb-6">LinkedIn</PillTag>
                <h2 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', marginBottom: '1.25rem' }}>
                  LinkedIn Growth and Personal Brand
                </h2>
                <p style={{ ...bodyText, marginBottom: '2rem' }}>
                  For founders, consultants, and B2B teams, LinkedIn is often the fastest route to the right conversations. I help you build a profile people trust and a posting rhythm you can keep up, so enquiries come to you instead of you chasing them.
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                  {[
                    <>Profile optimisation, so you show up in LinkedIn search for your services (<Link href="/blog/how-to-optimise-linkedin-profile" style={linkStyle}>see my guide</Link>)</>,
                    'A content plan built on what you know and who you want to reach',
                    'Post formats and hooks that get read, not scrolled past',
                    'A simple way to turn comments and profile views into calls',
                  ].map((item, i) => (
                    <li key={i} style={listItem}>
                      <span style={{ color: '#C4533A', flexShrink: 0 }}>→</span> <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="#enquiry" className="btn-primary">Work With Me</Link>
              </div>
              <div style={{ flex: '0 0 40%', background: '#141210', borderRadius: 16, padding: 32 }}>
                <p style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 600, fontSize: '0.75rem', color: '#C9BCA8', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.25rem' }}>
                  What you walk away with
                </p>
                {['A rewritten headline, About section, and Featured section', 'A 30-day content plan with post ideas', 'Templates for posts, comments, and DMs', 'A weekly routine that takes under two hours'].map((item) => (
                  <p key={item} style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.95rem', color: '#FAF8F4', lineHeight: 1.55, marginBottom: '0.9rem', display: 'flex', gap: '0.6rem' }}>
                    <span style={{ color: '#C4533A' }}>✓</span> {item}
                  </p>
                ))}
                <p style={{ fontFamily: 'var(--font-lora)', fontSize: '0.9rem', color: '#C9BCA8', fontStyle: 'italic', lineHeight: 1.6, marginTop: '1.25rem' }}>
                  "LinkedIn is not just social media. It's a search engine with a feed attached."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Product builds */}
        <section id="build" style={{ backgroundColor: '#FAF8F4', padding: 'clamp(60px, 8vw, 100px) 24px' }}>
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <div style={{ flex: 1 }}>
                <PillTag className="mb-6">Build and Market</PillTag>
                <h2 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', marginBottom: '1.25rem' }}>
                  Launch a Digital Product, With Marketing Built In
                </h2>
                <p style={{ ...bodyText, marginBottom: '2rem' }}>
                  Have an idea for a tool, app, or online product? I build first versions quickly with AI-assisted development, then market them with the same search and content systems I use for clients. You get a working product and a plan to bring its first users.
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                  {[
                    'A working first version (MVP) built with AI-assisted code',
                    'SEO-friendly structure from the first page',
                    'A launch plan: content, communities, and outreach',
                    'Visibility in AI search from day one',
                  ].map((item) => (
                    <li key={item} style={listItem}>
                      <span style={{ color: '#C4533A', flexShrink: 0 }}>→</span> {item}
                    </li>
                  ))}
                </ul>
                <Link href="#enquiry" className="btn-primary">Let's Talk</Link>
              </div>
              <div style={{ flex: '0 0 40%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {['Build', 'Optimise', 'Launch', 'Grow'].map((step, i) => (
                  <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        backgroundColor: '#C4533A',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        fontFamily: 'var(--font-archivo-black)',
                        color: '#FAF8F4',
                        fontWeight: 900,
                        fontSize: '1rem',
                      }}
                    >
                      {i + 1}
                    </div>
                    <span style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 600, fontSize: '1rem', color: '#1A1A1A' }}>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Ways to work together */}
        <section id="ways-to-work" style={{ backgroundColor: '#F5F0E8', padding: 'clamp(60px, 8vw, 100px) 24px' }}>
          <div className="max-w-6xl mx-auto">
            <h2 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', marginBottom: '1rem' }}>
              Three Ways to Work With Me
            </h2>
            <p style={{ ...bodyText, marginBottom: '2.5rem', maxWidth: 760 }}>
              Pick the setup that fits where your business is now. You can start small and move up later.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { title: 'One-time project', body: 'A defined piece of work with a fixed scope: an SEO audit, a new website, a GoHighLevel setup, or an automation build.', best: 'You know exactly what you need.' },
                { title: 'Monthly retainer', body: 'Ongoing work on one channel, such as SEO and AI search, with a monthly plan and a plain-English report.', best: 'You want steady growth from one channel.' },
                { title: 'Fractional marketer', body: 'I act as your part-time head of marketing: strategy, priorities, and hands-on work across search, website, CRM, and automation.', best: 'You need senior marketing help without a full-time hire.' },
              ].map((w) => (
                <div key={w.title} className="card-base" style={{ display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 700, fontSize: '1.15rem', color: '#1A1A1A', marginBottom: '0.6rem' }}>{w.title}</h3>
                  <p style={{ fontFamily: 'var(--font-lora)', fontSize: '0.95rem', color: '#5C5248', lineHeight: 1.65, marginBottom: '0.9rem', flex: 1 }}>{w.body}</p>
                  <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.88rem', color: '#1A1A1A' }}>
                    <strong>Best when:</strong> {w.best}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4-step process */}
        <section style={{ backgroundColor: '#FAF8F4', padding: 'clamp(60px, 8vw, 100px) 24px' }}>
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginBottom: '3rem' }}>How We Work Together</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { n: '01', label: 'Free call', desc: 'We talk through your business, your goals, and what is holding growth back.' },
                { n: '02', label: 'Plan', desc: 'You get a short plan with the few things that will make the biggest difference first.' },
                { n: '03', label: 'Build and run', desc: 'I do the work, or guide your team through it, with regular check-ins.' },
                { n: '04', label: 'Measure and improve', desc: 'Plain-English reports on leads, rankings, and AI visibility, then we adjust.' },
              ].map((step) => (
                <div key={step.n} className="text-center">
                  <div
                    style={{
                      fontFamily: 'var(--font-archivo-black)',
                      fontSize: '3rem',
                      fontWeight: 900,
                      color: '#C4533A',
                      lineHeight: 1,
                      marginBottom: '0.5rem',
                    }}
                  >
                    {step.n}
                  </div>
                  <p style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 700, fontSize: '1rem', color: '#1A1A1A', marginBottom: '0.5rem' }}>{step.label}</p>
                  <p style={{ fontFamily: 'var(--font-lora)', fontSize: '0.88rem', color: '#5C5248', lineHeight: 1.6 }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enquiry form */}
        <section id="enquiry" style={{ backgroundColor: '#F5F0E8', padding: 'clamp(60px, 8vw, 80px) 24px' }}>
          <div className="max-w-2xl mx-auto">
            <div className="card-base">
              <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', marginBottom: '0.75rem' }}>Tell Me What You Need</h2>
              <p style={{ fontFamily: 'var(--font-lora)', color: '#5C5248', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: 1.65 }}>
                Share a little about your business and the service you're interested in. I'll reply within 48 hours with next steps or a time for a free call.
              </p>
              <ContactForm />
            </div>
          </div>
        </section>

        <FaqBlock items={servicesFaqs} />
        <EmailCapture />
      </main>
      <Footer />
    </>
  )
}
