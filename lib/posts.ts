import { Post } from '@/components/blog/PostCard'
import { offPageSeoCheckers } from './post-content/off-page-seo-checkers'
import { geoTools } from './post-content/geo-tools'
import { rankInChatgpt } from './post-content/rank-in-chatgpt'
import { whiteLabelSeo } from './post-content/white-label-seo'
import { marketingEngineer } from './post-content/marketing-engineer'
import { contentEngineer } from './post-content/content-engineer'
import { marketingEngineerVs } from './post-content/marketing-engineer-vs'
import { becomeMarketingEngineer } from './post-content/become-marketing-engineer'

export interface FullPost extends Post {
  content: string
  author: string
}

export const allPosts: FullPost[] = [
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
    readTime: '8 min read',
    date: '2026-03-10',
    author: 'Usman Khizar',
    content: '',
  },
  {
    slug: 'geo-vs-seo',
    title: 'GEO vs SEO: Which One Should You Focus On in 2026?',
    teaser: 'Both matter. But the order you tackle them, and how you integrate them, changes everything.',
    category: 'SEO/GEO/AEO',
    readTime: '6 min read',
    date: '2026-03-01',
    author: 'Usman Khizar',
    content: `The question is wrong. It's not GEO vs SEO. It's understanding how they interact. But since everyone asks, here's the honest answer.

SEO optimises for rankings, click-through, organic traffic via ten blue links.

GEO optimises for citations in ChatGPT, Perplexity, Google AI Overviews. Being the source an AI pulls from.

Key difference in signals.

SEO: backlinks, on-page keywords, technical foundations, content depth.

GEO: entity clarity, structured answers, topical authority, factual specificity, schema markup.

They overlap. Both reward E-E-A-T. Both need topical depth. Both need authority.

Order that makes sense: build SEO foundations first. AI systems cite pages with domain authority. GEO without SEO is slower.

Who should prioritise GEO now: anyone in spaces where AI searches displace Google clicks. Finance, health, software comparisons, B2B research.

Who can wait: very local businesses where AI search hasn't hit. Window closing.

Practical answer: you don't choose. Build SEO foundation, layer GEO signals. Content that earns rankings earns citations if structured correctly.

Brands winning in 2026 build for both surfaces simultaneously.

Next, read [how to rank in ChatGPT](/blog/how-to-rank-in-chatgpt) and see the [best GEO tools](/blog/best-generative-engine-optimization-tools) for tracking AI visibility.

Need help with GEO? Book a [GEO consulting](/services/geo-consulting) session.`,
  },
  {
    slug: 'parasite-seo-7-platforms',
    title: 'Parasite SEO: 7 Platforms I Use to Rank Fast',
    teaser: 'High-authority platforms can rank in days, not months. Here are the seven I rely on for quick wins.',
    category: 'Parasite SEO',
    readTime: '6 min read',
    date: '2026-02-28',
    author: 'Usman Khizar',
    content: `Parasite SEO borrows domain authority from established platforms. You publish content on sites like Medium or LinkedIn, then link back to your main site. Rankings come fast because you're leveraging trust Google already gives these domains.

Most people get it wrong. They choose platforms with low authority. Or create thin content that adds no value. Or treat it like spam, stuffing links everywhere.

Here's how I do it. Seven platforms that work. Specific guidance for each.

## 1. LinkedIn Articles

Publish thought leadership pieces targeting commercial keywords. LinkedIn articles rank fast due to domain authority and Google's trust in the platform.

Best for B2B service keywords. "How to" queries in professional niches.

Write 800-1200 words. Include your expertise. Add one link to your site in the first paragraph. Another in the conclusion.

LinkedIn indexes articles quickly. They appear in Google results within days.

## 2. Medium

Publish data-led, long-form posts on topics where Medium already ranks. Use the Medium Partner Program tag correctly.

Best for informational SEO and tech topics.

Research what Medium ranks for. Write deeper content. Include stats, examples.

Tag your story with relevant topics. This gets distribution on Medium.

Link back naturally. One per 500 words.

## 3. Reddit

Publish genuine answers in subreddits where your target keyword shows up in Google results. Never promotional. Always add real value first.

Best for comparison queries. "Best X for Y" searches.

Find active threads. Answer questions thoroughly. Include your link if it adds value.

Reddit's authority passes to your site. But only if the community upvotes.

## 4. Substack

Publish newsletter issues that function as standalone articles. Substack pages are indexable and rank for niche authority terms.

Best for thought leadership and GEO citation signals.

Write weekly. Cover one topic deeply. Include data.

Substack builds your personal brand. Citations from AI systems follow.

## 5. Quora

Publish long, specific answers to questions your target audience asks. Add internal links where natural.

Best for question-based keywords and AEO signals.

Answer comprehensively. Use bullet points. Include sources.

Quora answers appear in featured snippets. High authority for questions.

## 6. YouTube

Publish keyword-optimised descriptions on videos that match search intent. YouTube ranks in Google video results and standard results.

Best for tutorial and how-to searches.

Write descriptions with keywords. Include timestamps. Link in bio.

YouTube's domain authority is massive. Videos rank fast.

## 7. GitHub

Publish README files and repository descriptions targeting developer-specific queries. High authority, underused.

Best for technical SEO and developer tool keywords.

Create repos with real code. Write detailed READMEs.

GitHub ranks for technical terms. Links from there carry weight.

Choose platforms based on competition. Match domain authority to keyword difficulty.

Avoid thin content. Don't over-optimise. Link aggressively.

Parasite SEO is fast but not permanent. Use it to build topical signals while your main domain compounds.

Want help with this? Get in touch.`,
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
    readTime: '5 min read',
    date: '2026-02-14',
    author: 'Usman Khizar',
    content: `LinkedIn is a search engine. Most people treat it like a CV. That's why their profile gets no inbound.

LinkedIn search matches keywords in headline, about section, experience titles, skills.

6 elements that matter most.

## 1. Headline

Not your job title. Your positioning statement with primary keyword. 160 characters. What you do + who for + result. Include keyword your ideal client searches.

## 2. About Section

First 2-3 lines before "see more" most important. Lead with outcome you deliver. Include primary and secondary keywords naturally. End with soft CTA using trigger word.

## 3. Featured Section

Treat as landing page. Lead magnet, best post, case study. Where profile visitors convert.

## 4. Experience Section

Use keyword-rich descriptions for each role. Don't list titles. Include what you did and keywords your work relates to.

## 5. Skills Section

LinkedIn's algorithm weights endorsed skills. Add skills matching target keywords. Get endorsements from connections.

## 6. Creator Mode

Turn it on. Adds Follow button, shows content topics, signals to algorithm you're a content creator, increases distribution of posts.

Profile photo and banner: warm, professional, consistent with brand. Banner states positioning in text.

URL: customise to your name or brand keyword. Affects LinkedIn internal search and Google indexing.

Most get wrong: stuffing keywords without context, ignoring featured section, using current employer as headline.

Optimised profile generates inbound. Unoptimised is dead end.

Want to grow on LinkedIn? Get in touch.`,
  },
  {
    slug: 'answer-engine-optimisation',
    title: 'Answer Engine Optimisation: What It Is and Why It Matters Now',
    teaser: 'AEO is about structuring content so search engines — and AI — can extract direct answers. Here is the full picture.',
    category: 'SEO/GEO/AEO',
    readTime: '5 min read',
    date: '2026-02-07',
    author: 'Usman Khizar',
    content: `Search is no longer a list of links. It's increasingly a direct answer. AEO is the practice of structuring content to BE that answer.

Answer engines work: featured snippets, People Also Ask, Google AI Overviews, ChatGPT, Perplexity. All pull from structured, authoritative content.

Why AEO matters: AI Overviews appear in roughly 40% of searches. Voice search is question-based. Zero-click results growing.

Core AEO signals.

1. Answer-first structure: put direct answer in first 100 words. AI systems pull from opening paragraph more than anywhere.

2. Question-based headings: structure H2s and H3s as questions audience asks. "What is X" before explaining X.

3. FAQPage schema: mark up FAQ sections with JSON-LD so Google pulls into featured snippet boxes and AI Overviews.

4. Factual specificity: vague content doesn't get cited. Specific data, named examples, direct definitions — what AI extracts and attributes.

5. Entity clarity: every page states who wrote it, topic covered, why author authoritative. Person schema and About schema help.

6. Topical depth: page covering topic comprehensively more likely cited than one skimming. Breadth less than depth on target topics.

AEO vs SEO vs GEO: AEO focuses on direct answers for AI. SEO on rankings. GEO on citations. All overlap in authority and structure.

Audit page for AEO readiness: 5-step checklist.

Step 1: Does first paragraph contain direct, complete answer?

Step 2: Are H2s and H3s question-formatted?

Step 3: Is FAQPage schema implemented?

Step 4: Are specific facts, stats, named examples present?

Step 5: Is Person schema on page?

Avoid: hedge phrases making content uncitable. "It depends", "many factors", "results may vary" without specifics.

AEO not separate strategy. What happens when you write content the way answer engines need to read it.

For ChatGPT specifically, read [how to rank in ChatGPT](/blog/how-to-rank-in-chatgpt).

Need AEO help? Book [AEO consulting](/services/aeo-consulting).`,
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
