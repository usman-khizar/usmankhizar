import { Post } from '@/components/blog/PostCard'
import { offPageSeoCheckers } from './post-content/off-page-seo-checkers'
import { geoTools } from './post-content/geo-tools'
import { rankInChatgpt } from './post-content/rank-in-chatgpt'
import { whiteLabelSeo } from './post-content/white-label-seo'
import { marketingEngineer } from './post-content/marketing-engineer'
import { contentEngineer } from './post-content/content-engineer'
import { marketingEngineerVs } from './post-content/marketing-engineer-vs'
import { becomeMarketingEngineer } from './post-content/become-marketing-engineer'
import { whatIsGeo } from './post-content/what-is-geo'
import { geoVsSeo } from './post-content/geo-vs-seo'
import { parasiteSeo } from './post-content/parasite-seo'
import { linkedinProfile } from './post-content/linkedin-profile'
import { aeo } from './post-content/aeo'
import { informationRetrievalSeo } from './post-content/information-retrieval-seo'
import { queryFanOut } from './post-content/query-fan-out'
import { retrievalAugmentedOptimization } from './post-content/retrieval-augmented-optimization'
import { gohighlevelPricing } from './post-content/gohighlevel-pricing'
import { shopifySeoCost } from './post-content/shopify-seo-cost'
import { healthcareSeoServices } from './post-content/healthcare-seo-services'
import { medicalSeoGuide } from './post-content/medical-seo-guide'
import { healthcareSeoAgency } from './post-content/healthcare-seo-agency'
import { automatedSeoSoftware } from './post-content/automated-seo-software'
import { seoStrategyPosts } from './post-content/seo-strategy-posts'
import { authorityPosts } from './post-content/authority-posts'
import { socialPosts } from './post-content/social-posts'

export interface FullPost extends Post {
  content: string
  author: string
  /** FAQs kept beside the article. Older posts keep theirs in lib/faqs.ts. */
  faqs?: { q: string; a: string }[]
}

export const allPosts: FullPost[] = [
  ...seoStrategyPosts,
  ...authorityPosts,
  ...socialPosts,
  {
    slug: 'automated-seo-software',
    title: '10 Best Automated SEO Software Tools (and What Not to Automate)',
    teaser: 'Which SEO automation tools only monitor and which actually fix things: Semrush, Ahrefs, Search Atlas, Screaming Frog, and more, plus free options and DIY workflows.',
    category: 'SEO',
    readTime: '9 min read',
    date: '2026-12-17',
    author: 'Usman Khizar',
    content: automatedSeoSoftware,
  },
  {
    slug: 'what-are-healthcare-seo-services',
    title: 'What Are Healthcare SEO Services? What You Get and What to Avoid',
    teaser: 'The 7 services that help clinics and practices rank on Google, Maps, and AI search, why health SEO has stricter rules, and what you should never pay for.',
    category: 'Healthcare SEO',
    readTime: '7 min read',
    date: '2026-12-17',
    author: 'Usman Khizar',
    content: healthcareSeoServices,
  },
  {
    slug: 'medical-seo-guide',
    title: 'Medical SEO: How Clinics and Practices Rank on Google and AI Search',
    teaser: 'A step-by-step medical SEO guide: local listings, treatment pages, E-E-A-T, technical basics, links, and the advertising and privacy rules to respect.',
    category: 'Healthcare SEO',
    readTime: '8 min read',
    date: '2026-12-17',
    author: 'Usman Khizar',
    content: medicalSeoGuide,
  },
  {
    slug: 'how-to-choose-a-healthcare-seo-agency',
    title: 'How to Choose a Healthcare SEO Agency: 8 Questions and the Red Flags',
    teaser: 'Agency, consultant, or in-house? The questions to ask a healthcare SEO provider, the red flags that should end the call, and what drives the cost.',
    category: 'Healthcare SEO',
    readTime: '6 min read',
    date: '2026-12-17',
    author: 'Usman Khizar',
    content: healthcareSeoAgency,
  },
  {
    slug: 'true-cost-of-ignoring-shopify-seo',
    title: 'The True Cost of Ignoring Shopify SEO (and What to Fix First)',
    teaser: 'Skipping SEO on a Shopify store means paying for almost every visitor. What it really costs, five common problems, and the fixes to make first.',
    category: 'SEO',
    readTime: '6 min read',
    date: '2026-12-15',
    author: 'Usman Khizar',
    content: shopifySeoCost,
  },
  {
    slug: 'gohighlevel-pricing',
    title: 'GoHighLevel Pricing 2026: Plans and Real Monthly Costs',
    teaser: 'Starter $97, Unlimited $297, Founder $497, plus texts, calls, email, and AI. Every GoHighLevel cost checked on HighLevel’s own pages, with real monthly examples.',
    category: 'GoHighLevel',
    readTime: '9 min read',
    date: '2026-12-12',
    author: 'Usman Khizar',
    content: gohighlevelPricing,
  },
  {
    slug: 'information-retrieval-seo',
    title: 'Information Retrieval SEO: How Search Engines and AI Find Your Content',
    teaser: 'Every search engine and AI assistant is a retrieval system. How I use crawl, retrieve, rank and generate to find where a page drops out, and fix it.',
    category: 'SEO/GEO/AEO',
    readTime: '8 min read',
    date: '2026-12-09',
    author: 'Usman Khizar',
    content: informationRetrievalSeo,
  },
  {
    slug: 'query-fan-out',
    title: 'Query Fan-Out: What It Is and What It Means for SEO',
    teaser: 'AI search splits one question into many searches. What Google and OpenAI say about query fan-out, and how I plan content for it without making spam pages.',
    category: 'SEO/GEO/AEO',
    readTime: '8 min read',
    date: '2026-12-09',
    author: 'Usman Khizar',
    content: queryFanOut,
  },
  {
    slug: 'retrieval-augmented-optimization',
    title: 'RAG Optimization for Marketers: Retrieval-Augmented Optimization Explained',
    teaser: 'AI search retrieves before it writes. The five checkpoints where content gets lost in a RAG system, and my checklist for getting retrieved and cited.',
    category: 'SEO/GEO/AEO',
    readTime: '8 min read',
    date: '2026-12-09',
    author: 'Usman Khizar',
    content: retrievalAugmentedOptimization,
  },
  {
    slug: 'marketing-engineer',
    title: 'What Is a Marketing Engineer? Role, Skills, and Tools',
    teaser: 'A marketing engineer builds AI systems and automations that run marketing work. What the role does, the skills it needs, and how it compares with related jobs.',
    category: 'Marketing',
    readTime: '9 min read',
    date: '2026-12-08',
    author: 'Usman Khizar',
    content: marketingEngineer,
  },
  {
    slug: 'content-engineer',
    title: 'What Is a Content Engineer in Marketing?',
    teaser: 'What a content engineer does, the skills the role needs, and how it differs from content writers, strategists, and marketing engineers.',
    category: 'Marketing',
    readTime: '7 min read',
    date: '2026-12-08',
    author: 'Usman Khizar',
    content: contentEngineer,
  },
  {
    slug: 'marketing-engineer-vs-gtm-engineer',
    title: 'Marketing Engineer vs. GTM Engineer, Growth Engineer, and Marketing Ops',
    teaser: 'How six similar-sounding roles differ, what each one owns, and which one your business actually needs.',
    category: 'Marketing',
    readTime: '8 min read',
    date: '2026-12-08',
    author: 'Usman Khizar',
    content: marketingEngineerVs,
  },
  {
    slug: 'how-to-become-a-marketing-engineer',
    title: 'How to Become a Marketing Engineer: A Practical Path',
    teaser: 'The skills to learn, in order, and the portfolio projects that prove you can build marketing systems.',
    category: 'Marketing',
    readTime: '7 min read',
    date: '2026-12-08',
    author: 'Usman Khizar',
    content: becomeMarketingEngineer,
  },
  {
    slug: 'best-generative-engine-optimization-tools',
    title: 'Best Generative Engine Optimization (GEO) Tools for 2026',
    teaser: 'The 10 best GEO tools for tracking your brand in ChatGPT, Google AI Overviews, AI Mode, and Perplexity, with free options and checked prices.',
    category: 'SEO/GEO/AEO',
    readTime: '12 min read',
    date: '2026-12-08',
    author: 'Usman Khizar',
    content: geoTools,
  },
  {
    slug: 'how-to-rank-in-chatgpt',
    title: 'How to Rank in ChatGPT: A Practical Guide for 2026',
    teaser: 'How ChatGPT search chooses sources, the 8 steps that get your brand cited, and how to check whether it is working.',
    category: 'SEO/GEO/AEO',
    readTime: '10 min read',
    date: '2026-12-08',
    author: 'Usman Khizar',
    content: rankInChatgpt,
  },
  {
    slug: 'white-label-seo',
    title: 'White Label SEO: What It Is and How It Works',
    teaser: 'How agencies sell SEO under their own brand, what white label SEO includes, how to price it, and 10 questions to ask a partner.',
    category: 'SEO',
    readTime: '9 min read',
    date: '2026-12-08',
    author: 'Usman Khizar',
    content: whiteLabelSeo,
  },
  {
    slug: 'best-off-page-seo-checker',
    title: '10 Best Off-Page SEO Checkers (Free and Paid) for 2026',
    teaser: 'The 10 best off-page SEO checkers and tools for backlinks, authority, and brand mentions, with what each one lets you do for free.',
    category: 'SEO',
    readTime: '11 min read',
    date: '2026-11-27',
    author: 'Usman Khizar',
    content: offPageSeoCheckers,
  },
  {
    slug: 'what-is-generative-engine-optimization',
    title: 'What is Generative Engine Optimisation? The 2026 Guide',
    teaser: "GEO is the practice of optimising content so AI systems cite you. Here's everything you need to know to get started.",
    category: 'SEO/GEO/AEO',
    readTime: '9 min read',
    date: '2026-03-10',
    author: 'Usman Khizar',
    content: whatIsGeo,
  },
  {
    slug: 'geo-vs-seo',
    title: 'GEO vs SEO: Which One Should You Focus On in 2026?',
    teaser: 'Both matter. But the order you tackle them, and how you integrate them, changes everything.',
    category: 'SEO/GEO/AEO',
    readTime: '7 min read',
    date: '2026-03-01',
    author: 'Usman Khizar',
    content: geoVsSeo,
  },
  {
    slug: 'parasite-seo-7-platforms',
    title: 'Parasite SEO: 7 Platforms I Use to Rank Fast',
    teaser: 'High-authority platforms can rank in days, not months. Here are the seven I rely on for quick wins.',
    category: 'Parasite SEO',
    readTime: '8 min read',
    date: '2026-02-28',
    author: 'Usman Khizar',
    content: parasiteSeo,
  },
  {
    slug: 'how-to-get-cited-by-perplexity',
    title: 'How to Get Your Page Cited by Perplexity',
    teaser: 'Perplexity cites sources differently from Google. Here is exactly how to structure content for AI citation.',
    category: 'SEO/GEO/AEO',
    readTime: '7 min read',
    date: '2026-02-20',
    author: 'Usman Khizar',
    content: '',
  },
  {
    slug: 'how-to-optimise-linkedin-profile',
    title: 'How to Optimise Your LinkedIn Profile for Search and Visibility',
    teaser: "LinkedIn has its own algorithm. Here's how to optimise your profile so the right people find you.",
    category: 'LinkedIn',
    readTime: '7 min read',
    date: '2026-02-14',
    author: 'Usman Khizar',
    content: linkedinProfile,
  },
  {
    slug: 'answer-engine-optimisation',
    title: 'Answer Engine Optimisation: What It Is and Why It Matters Now',
    teaser: 'AEO is about structuring content so search engines — and AI — can extract direct answers. Here is the full picture.',
    category: 'SEO/GEO/AEO',
    readTime: '8 min read',
    date: '2026-02-07',
    author: 'Usman Khizar',
    content: aeo,
  },
]

export function getPostBySlug(slug: string): FullPost | undefined {
  return allPosts.find((p) => p.slug === slug)
}

/** Announced but not written yet. Kept out of listings, the sitemap, and search. */
const unwritten = new Set(['how-to-get-cited-by-perplexity'])

export const publishedPosts = allPosts.filter((p) => !unwritten.has(p.slug))

export function isPublished(slug: string) {
  return !unwritten.has(slug)
}

/** Only what a card shows. Cards are client components, so passing a full post would send the whole article to the browser. */
export function toCard({ slug, title, teaser, category, readTime, date }: FullPost): Post {
  return { slug, title, teaser, category, readTime, date }
}

/** Posts in the same category first, then others. */
export function relatedPosts(post: FullPost, count = 3): Post[] {
  const i = publishedPosts.findIndex((p) => p.slug === post.slug)
  // Start after the current post so articles in one category link on to each other, not all to the same three.
  const others = [...publishedPosts.slice(i + 1), ...publishedPosts.slice(0, Math.max(i, 0))]
  const same = others.filter((p) => p.category === post.category)
  const rest = others.filter((p) => p.category !== post.category)
  return [...same, ...rest].slice(0, count).map(toCard)
}
