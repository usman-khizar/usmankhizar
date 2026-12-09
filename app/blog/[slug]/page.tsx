import { postExtraFaqs } from '@/lib/faqs-extra'
import { postFaqs } from '@/lib/faqs'
import type { Metadata } from 'next'
import { coverImage, COVER_HEIGHT, COVER_WIDTH } from '@/lib/blog-images'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import EmailCapture from '@/components/sections/EmailCapture'
import PillTag from '@/components/ui/PillTag'
import PostCard from '@/components/blog/PostCard'
import PostBody from '@/components/blog/PostBody'
import SubscribeForm from '@/components/forms/SubscribeForm'
import { canCaptureLeads } from '@/lib/crm'
import { allPosts, getPostBySlug, isPublished, publishedPosts } from '@/lib/posts'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return allPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.teaser,
    openGraph: {
      images: [{ url: coverImage(slug), width: COVER_WIDTH, height: COVER_HEIGHT, alt: post.title }],
      type: 'article',
      title: `${post.title} | Usman Khizar`,
      description: post.teaser,
      url: `https://usmankhizar.com/blog/${slug}`,
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.teaser, images: [coverImage(slug)] },
    alternates: { canonical: `https://usmankhizar.com/blog/${slug}` },
    ...(isPublished(slug) ? {} : { robots: { index: false, follow: true } }),
  }
}

type RichPostContent = {
  statValue: string
  statLabel: string
  intro: string
  sections: { heading: string; body: string }[]
  quote: string
  faqs: { q: string; a: string }[]
}

const richPostsContent: Record<string, RichPostContent> = {
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const richContent = richPostsContent[slug]
  const related = publishedPosts.filter((p) => p.slug !== slug).slice(0, 3)

  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.teaser,
    author: { '@type': 'Person', name: 'Usman Khizar', url: 'https://usmankhizar.com' },
    datePublished: post.date,
    image: `https://usmankhizar.com${coverImage(slug)}`,
    url: `https://usmankhizar.com/blog/${slug}`,
  }

  const baseFaqs = richContent?.faqs ?? postFaqs[slug] ?? null
  const faqs = baseFaqs ? [...baseFaqs, ...(postExtraFaqs[slug] ?? [])] : null
  const faqSchema = faqs
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      }
    : null

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      <Navbar />
      <main style={{ paddingTop: 64 }}>
        {/* Post header */}
        <section style={{ backgroundColor: '#F5F0E8', padding: 'clamp(50px, 7vw, 90px) 24px', position: 'relative' }}>
          <div className="max-w-3xl mx-auto">
            <PillTag className="mb-5">{post.category}</PillTag>
            <h1
              style={{
                fontFamily: 'var(--font-archivo-black)',
                fontWeight: 900,
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                color: '#1A1A1A',
                lineHeight: 1.1,
                marginBottom: '1rem',
              }}
            >
              {post.title}
            </h1>
            <p style={{ fontFamily: 'var(--font-lora)', fontSize: '1.1rem', color: '#5C5248', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              {post.teaser}
            </p>
            <div className="flex flex-wrap gap-4 items-center" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.82rem', color: '#5C5248' }}>
              <span>By <strong style={{ color: '#1A1A1A' }}>{post.author}</strong></span>
              <span>·</span>
              <span>{new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
          </div>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 8, backgroundColor: '#C4533A' }} />
        </section>

        {/* Post body + sidebar */}
        <section style={{ backgroundColor: '#FAF8F4', padding: 'clamp(50px, 6vw, 80px) 24px' }}>
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">
            {/* Body */}
            <article style={{ flex: 1, maxWidth: 680 }}>
              <Image
                src={coverImage(slug)}
                alt={post.title}
                width={COVER_WIDTH}
                height={COVER_HEIGHT}
                priority
                sizes="(max-width: 768px) 100vw, 680px"
                style={{ width: '100%', height: 'auto', borderRadius: 12, marginBottom: '2rem', border: '1px solid #E2D9CB' }}
              />
              {richContent ? (
                <>
                  {/* Stat callout */}
                  <div style={{ backgroundColor: '#F5F0E8', borderLeft: '3px solid #C4533A', padding: '16px 20px', borderRadius: '0 8px 8px 0', marginBottom: '2rem' }}>
                    <span style={{ fontFamily: 'var(--font-jetbrains-mono)', fontSize: '1.5rem', color: '#C4533A', fontWeight: 700 }}>{richContent.statValue}</span>
                    <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.9rem', color: '#5C5248', marginTop: '0.25rem' }}>{richContent.statLabel}</p>
                  </div>

                  <p style={{ fontFamily: 'var(--font-lora)', fontSize: '1.05rem', color: '#5C5248', lineHeight: 1.8, marginBottom: '2rem' }}>
                    {richContent.intro}
                  </p>

                  {richContent.sections.map((section) => (
                    <div key={section.heading} style={{ marginBottom: '2.5rem' }}>
                      <h2 style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 700, fontSize: '1.25rem', color: '#1A1A1A', marginBottom: '0.75rem' }}>
                        {section.heading}
                      </h2>
                      <p style={{ fontFamily: 'var(--font-lora)', fontSize: '1.05rem', color: '#5C5248', lineHeight: 1.8 }}>
                        {section.body}
                      </p>
                    </div>
                  ))}

                  {/* Pull quote */}
                  <blockquote
                    style={{
                      borderLeft: '3px solid #C4533A',
                      paddingLeft: '1.5rem',
                      margin: '2.5rem 0',
                    }}
                  >
                    <p style={{ fontFamily: 'var(--font-lora)', fontStyle: 'italic', fontSize: '1.15rem', color: '#1A1A1A', lineHeight: 1.7 }}>
                      "{richContent.quote}"
                    </p>
                    <footer style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.85rem', color: '#5C5248', marginTop: '0.5rem' }}>
                      — Usman Khizar
                    </footer>
                  </blockquote>

                  {faqs && <PostFaqs faqs={faqs} />}
                </>
              ) : post.content ? (
                <>
                  <PostBody content={post.content} />
                  {faqs && <PostFaqs faqs={faqs} />}
                </>
              ) : (
                <div>
                  <p style={{ fontFamily: 'var(--font-lora)', fontSize: '1.05rem', color: '#5C5248', lineHeight: 1.8, marginBottom: '2rem' }}>
                    This post is coming soon. <Link href="/blog" style={{ color: '#C4533A', fontWeight: 600 }}>Browse all posts →</Link>
                  </p>
                </div>
              )}
            </article>

            {/* Sidebar — desktop only */}
            <aside
              className="hidden lg:block"
              style={{ width: 260, flexShrink: 0 }}
            >
              <div style={{ position: 'sticky', top: 88, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {/* TOC */}
                {richContent && (
                  <div className="card-base" style={{ padding: 20 }}>
                    <p style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 600, fontSize: '0.75rem', letterSpacing: '0.08em', color: '#5C5248', textTransform: 'uppercase', marginBottom: '1rem' }}>
                      Contents
                    </p>
                    <div className="flex flex-col gap-2">
                      {richContent.sections.map((s) => (
                        <p key={s.heading} style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.82rem', color: '#5C5248', lineHeight: 1.4, cursor: 'pointer' }}>
                          {s.heading}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
                {/* Mini email capture */}
                {canCaptureLeads() && (
                  <div style={{ backgroundColor: '#141210', borderRadius: 14, padding: 20 }}>
                    <p style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 700, fontSize: '0.9rem', color: '#FAF8F4', marginBottom: '0.5rem' }}>Get my marketing notes</p>
                    <p style={{ fontFamily: 'var(--font-lora)', fontSize: '0.82rem', color: '#C9BCA8', marginBottom: '1rem', lineHeight: 1.5 }}>
                      Brand, search, and automation. Free.
                    </p>
                    <SubscribeForm compact />
                  </div>
                )}
              </div>
            </aside>
          </div>
        </section>

        {/* Author card + share */}
        <section style={{ backgroundColor: '#F5F0E8', padding: 'clamp(40px, 5vw, 60px) 24px' }}>
          <div className="max-w-3xl mx-auto">
            <div className="card-base flex flex-col sm:flex-row gap-5 items-start">
              <div style={{ width: 64, height: 64, borderRadius: '50%', border: '2px solid #C9BCA8', flexShrink: 0, overflow: 'hidden', position: 'relative' }}>
                <Image src="/usman-khizar.jpg" alt="Usman Khizar" fill style={{ objectFit: 'cover', objectPosition: 'center top' }} sizes="64px" />
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 700, fontSize: '1rem', color: '#1A1A1A', marginBottom: '0.3rem' }}>Usman Khizar</p>
                <p style={{ fontFamily: 'var(--font-lora)', fontSize: '0.9rem', color: '#5C5248', lineHeight: 1.65, marginBottom: '0.75rem' }}>
                  Search marketer specialising in SEO, GEO, and AEO. I help founders and businesses get found everywhere in search.
                </p>
                <Link href="/about" style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 600, fontSize: '0.85rem', color: '#C4533A', textDecoration: 'none' }}>
                  More about Usman →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Related posts */}
        <section style={{ backgroundColor: '#FAF8F4', padding: 'clamp(40px, 6vw, 70px) 24px' }}>
          <div className="max-w-5xl mx-auto">
            <h2 className="section-title mb-8" style={{ fontSize: '1.5rem' }}>Keep Reading</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>

        <EmailCapture />
      </main>
      <Footer />
    </>
  )
}

/** Renders the plain-text posts in lib/posts.ts: blank lines split blocks, "## " starts a heading. */

function PostFaqs({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div style={{ marginTop: '3rem', borderTop: '1px solid #C9BCA8', paddingTop: '2.5rem' }}>
      <h2 style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 700, fontSize: '1.25rem', color: '#1A1A1A', marginBottom: '1.5rem' }}>
        Frequently Asked Questions
      </h2>
      <div className="flex flex-col gap-5">
        {faqs.map((faq) => (
          <div key={faq.q}>
            <h3 style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 600, fontSize: '0.95rem', color: '#1A1A1A', marginBottom: '0.4rem' }}>
              {faq.q}
            </h3>
            <p style={{ fontFamily: 'var(--font-lora)', fontSize: '0.92rem', color: '#5C5248', lineHeight: 1.65 }}>
              {faq.a}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
