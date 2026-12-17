// What render.mjs draws. Covers: one per post. Infographics: section graphics. Shots: vendor homepages for listicles.
// Keep infographic text in step with the post it illustrates; it is a summary of that post, not new claims.

export const covers = [
  { slug: 'automated-seo-software', category: 'SEO tools', title: 'Best Automated SEO Software', kicker: 'What to automate, and what not to', tags: ['Site audits', 'Rank tracking', 'On-page fixes', 'Reports'] },
  { slug: 'what-are-healthcare-seo-services', category: 'Healthcare SEO', title: 'What Are Healthcare SEO Services?', kicker: 'What you get, and what to avoid', tags: ['Local SEO', 'Treatment pages', 'E-E-A-T', 'Reviews'] },
  { slug: 'medical-seo-guide', category: 'Healthcare SEO', title: 'Medical SEO, Step by Step', kicker: 'Rank on Google, Maps, and AI search', tags: ['Google Business Profile', 'Treatment pages', 'Schema', 'Privacy'] },
  { slug: 'how-to-choose-a-healthcare-seo-agency', category: 'Healthcare SEO', title: 'Choosing a Healthcare SEO Agency', kicker: '8 questions and the red flags', tags: ['Clinical review', 'Reporting', 'Contracts', 'Cost'] },
  { slug: 'gohighlevel-pricing', category: 'GoHighLevel', title: 'GoHighLevel Pricing 2026', kicker: 'Plans, usage costs, and what you really pay', tags: ['Starter $97', 'Unlimited $297', 'Founder $497', 'Usage fees'] },
  { slug: 'true-cost-of-ignoring-shopify-seo', category: 'E-commerce SEO', title: 'The True Cost of Ignoring Shopify SEO', kicker: 'What it costs, and what to fix first', tags: ['Product pages', 'Collections', 'Site speed', 'Structured data'] },
  { slug: 'best-off-page-seo-checker', category: 'SEO', title: '10 Best Off-Page SEO Checkers', kicker: 'Free and paid tools for backlinks, authority, and mentions', tags: ['Backlinks', 'Referring domains', 'Brand mentions', 'Lost links'] },
  { slug: 'best-generative-engine-optimization-tools', category: 'GEO', title: 'Best GEO Tools for 2026', kicker: 'Track your brand in ChatGPT and AI Overviews', tags: ['ChatGPT', 'AI Overviews', 'Perplexity', 'Gemini'] },
  { slug: 'how-to-rank-in-chatgpt', category: 'AI search', title: 'How to Rank in ChatGPT', kicker: 'Get your brand cited in AI answers', tags: ['OAI-SearchBot', 'Direct answers', 'Original facts', 'Brand mentions'] },
  { slug: 'white-label-seo', category: 'Agencies', title: 'White Label SEO, Explained', kicker: 'Sell SEO under your own brand', tags: ['Audits', 'Content', 'Link building', 'Branded reports'] },
  { slug: 'marketing-engineer', category: 'Marketing', title: 'What Is a Marketing Engineer?', kicker: 'The marketer who builds the systems', tags: ['AI agents', 'Automation', 'CRM', 'Reporting'] },
  { slug: 'content-engineer', category: 'Marketing', title: 'What Is a Content Engineer?', kicker: 'The systems behind content at scale', tags: ['Research', 'Briefs', 'Drafts', 'Quality checks'] },
  { slug: 'marketing-engineer-vs-gtm-engineer', category: 'Marketing', title: 'Marketing Engineer vs. GTM Engineer', kicker: 'Six roles, and which one you need', tags: ['Marketing engineer', 'GTM engineer', 'Growth engineer', 'Marketing ops'] },
  { slug: 'how-to-become-a-marketing-engineer', category: 'Careers', title: 'How to Become a Marketing Engineer', kicker: 'The skills to learn, in order', tags: ['Marketing', 'Automation', 'AI models', 'Portfolio'] },
  { slug: 'what-is-generative-engine-optimization', category: 'GEO', title: 'What Is Generative Engine Optimisation?', kicker: 'How to get cited by AI search', tags: ['ChatGPT', 'Perplexity', 'AI Overviews', 'Citations'] },
  { slug: 'geo-vs-seo', category: 'SEO / GEO', title: 'GEO vs SEO', kicker: 'Which one to focus on, and in what order', tags: ['Rankings', 'AI citations', 'Authority', 'Structure'] },
  { slug: 'parasite-seo-7-platforms', category: 'SEO', title: 'Parasite SEO: 7 Platforms', kicker: 'Publishing on trusted sites, done safely', tags: ['LinkedIn', 'Medium', 'Reddit', 'YouTube'] },
  { slug: 'how-to-optimise-linkedin-profile', category: 'LinkedIn', title: 'Optimise Your LinkedIn Profile', kicker: 'Get found by the right people', tags: ['Headline', 'About', 'Featured', 'Skills'] },
  { slug: 'answer-engine-optimisation', category: 'AEO', title: 'Answer Engine Optimisation', kicker: 'Be the answer, not a link', tags: ['Featured snippets', 'AI Overviews', 'Voice', 'FAQ schema'] },
  { slug: 'how-to-get-cited-by-perplexity', category: 'GEO', title: 'How to Get Cited by Perplexity', kicker: 'Coming soon', tags: ['Perplexity', 'Citations', 'Sources'] },
  { slug: 'information-retrieval-seo', category: 'AI search', title: 'Information Retrieval SEO', kicker: 'How search engines and AI find your content', tags: ['Crawl and index', 'Retrieve', 'Rank', 'Generate'] },
  { slug: 'query-fan-out', category: 'AI search', title: 'Query Fan-Out, Explained', kicker: 'One question, many searches, one answer', tags: ['AI Mode', 'ChatGPT search', 'Sub-queries', 'Coverage'] },
  { slug: 'retrieval-augmented-optimization', category: 'AI search', title: 'RAG Optimization for Marketers', kicker: 'Get retrieved, then get cited', tags: ['Crawl', 'Chunk', 'Retrieve', 'Cite'] },
]

export const infographics = [
  {
    slug: 'best-off-page-seo-checker', name: 'off-page-check-steps', type: 'steps', cols: 2, kicker: 'Process',
    title: 'How to run an off-page SEO check in 6 steps', sub: 'Repeat monthly during a link-building campaign, quarterly otherwise.',
    items: [['Open Search Console Links', 'Note your top linking sites and most-linked pages.'], ['Run a backlink checker', 'Ahrefs, Semrush, or Moz: referring domains and authority.'], ['Compare 2–3 competitors', 'List sites that link to them but not to you.'], ['Win back lost links', 'Ask sites to restore or update valuable links.'], ['Check for risky links', 'Sudden spikes, irrelevant sites, odd anchor text.'], ['Claim unlinked mentions', 'Ask sites that name you to add a link.']],
  },
  {
    slug: 'best-generative-engine-optimization-tools', name: 'what-geo-tools-measure', type: 'steps', cols: 2, kicker: 'How GEO tools work', bullets: true,
    title: 'What a GEO tool measures', sub: 'It runs your prompts in AI engines on a schedule and records each answer.',
    items: [['Mentions', 'How often AI answers name your brand.'], ['Citations', 'Which pages AI engines link to as sources.'], ['Share of voice', 'Your mentions compared with competitors.'], ['Sentiment and position', 'Recommended first, listed fifth, or described negatively.'], ['Source domains', 'The third-party sites AI engines rely on in your category.'], ['AI crawler activity', 'Which AI bots visit your site, on some tools.']],
  },
  {
    slug: 'how-to-rank-in-chatgpt', name: 'rank-in-chatgpt-steps', type: 'steps', cols: 2, kicker: 'Checklist',
    title: '8 steps to get cited by ChatGPT', sub: 'There is no paid placement. OpenAI says it ranks results using multiple factors.',
    items: [['Allow OAI-SearchBot', 'Check robots.txt and your firewall or CDN.'], ['Rank in normal search', 'Indexable pages, clear titles, Bing Webmaster Tools.'], ['Answer in two sentences', 'Put the direct answer first, then explain.'], ['Add original facts', 'Your numbers, named examples, and dates.'], ['Question-style headings', 'Short sections that can be quoted alone.'], ['One consistent brand', 'Same name and description everywhere.'], ['Earn trusted mentions', 'On the sites ChatGPT already cites.'], ['Keep pages updated', 'Review key pages every quarter.']],
  },
  {
    slug: 'white-label-seo', name: 'how-white-label-seo-works', type: 'steps', cols: 1, kicker: 'How it works',
    title: 'White label SEO in 5 steps', sub: 'Your agency stays the face of the relationship from start to finish.',
    items: [['The agency sells', 'Wins the client, agrees the goals, and sets the monthly price.'], ['The partner audits', 'Reviews the client site and suggests a plan.'], ['The agency approves', 'Checks the plan matches what was promised.'], ['The partner delivers', 'Technical fixes, content, local SEO, and links.'], ['The agency reports', 'Sends branded reports built from the partner’s data.']],
  },
  {
    slug: 'marketing-engineer', name: 'marketing-engineer-skills', type: 'compare', accent: 1, kicker: 'Skills',
    title: 'The two halves of a marketing engineer', sub: 'Marketing judgment decides what to build. Builder skills make it run.',
    columns: [
      { title: 'Marketing skills', items: ['Positioning, messaging, and copy', 'SEO and AI search (GEO and AEO)', 'Funnels, lead capture, and conversion', 'Analytics: which numbers matter'] },
      { title: 'Builder skills', items: ['Workflow automation: n8n, Make, Zapier', 'AI models: prompts, structured output, checks', 'APIs and webhooks', 'CRM setup: GoHighLevel or HubSpot', 'Basic JavaScript or Python'] },
    ],
  },
  {
    slug: 'content-engineer', name: 'content-pipeline', type: 'steps', cols: 2, kicker: 'The content pipeline',
    title: 'What a content engineer builds', sub: 'Editors judge the work. The system does the repeat steps.',
    items: [['Research', 'Keyword, competitor, and customer data.'], ['Briefs', 'Intent, questions, sources, and links.'], ['Drafting', 'Prompts and brand rules for first drafts.'], ['Quality checks', 'Facts, phrases, and on-page SEO.'], ['Publishing', 'Titles, schema, and images in the CMS.'], ['Refreshing', 'Flags pages losing traffic or out of date.']],
  },
  {
    slug: 'marketing-engineer-vs-gtm-engineer', name: 'which-role', type: 'compare', kicker: 'Quick guide',
    title: 'Which role does your business need?', sub: 'Match the role to the problem you have today.',
    columns: [
      { title: 'If your problem is…', items: ['Too many repeat marketing tasks', 'Lost leads and unreliable reports', 'Outbound is your main channel', 'Growth depends on the product', 'Selling a technical product', 'Small budget'] },
      { title: 'Start with', items: ['Marketing engineer', 'Marketing operations', 'GTM engineer', 'Growth engineer', 'Technical marketing engineer', 'A fractional marketer'] },
    ], accent: 1,
  },
  {
    slug: 'how-to-become-a-marketing-engineer', name: 'learning-path', type: 'steps', cols: 1, kicker: 'Learning path',
    title: 'Become a marketing engineer in 7 steps', sub: 'Learn in this order. Each step builds on the one before.',
    items: [['Marketing fundamentals', 'Positioning, SEO and AI search, funnels, analytics.'], ['Workflow automation', 'Go deep on one tool: n8n, Make, or Zapier.'], ['AI models', 'Reusable prompts, examples, structured output, checks.'], ['APIs and webhooks', 'How tools send and receive data.'], ['A CRM', 'Pipelines, forms, tags, and automated follow-up.'], ['A little code', 'JavaScript or Python to transform data.'], ['A portfolio', '3–5 real systems with the problem, build, and result.']],
  },
  {
    slug: 'what-is-generative-engine-optimization', name: 'geo-pillars', type: 'steps', cols: 3, kicker: 'The three pillars of GEO',
    title: 'What makes AI engines cite a page', sub: 'Generative engines quote pages that are easy to trust and easy to lift.',
    items: [['Information density', 'Specific facts, numbers, dates, and named examples.'], ['Structure', 'Direct answers first, question headings, short sections.'], ['Authority', 'A brand other trusted sites already describe.']],
  },
  {
    slug: 'geo-vs-seo', name: 'geo-vs-seo-compare', type: 'compare', kicker: 'Side by side',
    title: 'GEO vs SEO at a glance', sub: 'Different goals, mostly the same foundations.',
    columns: [
      { title: 'SEO', items: [['Goal', 'Rank in search results'], ['Win', 'A click from the results page'], ['Main signals', 'Relevance, links, technical health'], ['Measure in', 'Search Console, rank trackers']] },
      { title: 'GEO', items: [['Goal', 'Be cited in AI answers'], ['Win', 'A mention or citation in the answer'], ['Main signals', 'Clear answers, facts, brand mentions'], ['Measure in', 'AI visibility tools, Bing AI Performance']] },
    ], accent: 1,
  },
  {
    slug: 'parasite-seo-7-platforms', name: 'parasite-platforms', type: 'steps', cols: 2, kicker: 'Platforms',
    title: '7 platforms for publishing beyond your site', sub: 'Publish genuinely useful content and link back where it helps the reader.',
    items: [['LinkedIn articles', 'B2B and professional topics.'], ['Medium', 'Long-form, data-led posts.'], ['Reddit', 'Helpful answers in the right subreddits.'], ['Quora', 'Answers to specific questions.'], ['YouTube', 'Video tutorials and walkthroughs.'], ['Substack', 'A newsletter on a trusted domain.'], ['GitHub', 'Documented tools for developer topics.']],
  },
  {
    slug: 'how-to-optimise-linkedin-profile', name: 'linkedin-elements', type: 'steps', cols: 2, kicker: 'Profile checklist',
    title: 'The 6 parts of a LinkedIn profile that get you found', sub: 'LinkedIn search reads your headline, About section, experience, and skills.',
    items: [['Headline', 'What you do, who for, and the result.'], ['About section', 'Lead with the outcome in the first two lines.'], ['Featured section', 'Your best proof: a case study or lead magnet.'], ['Experience', 'Keyword-rich descriptions of what you did.'], ['Skills', 'Match the terms your clients search.'], ['Custom URL', 'Your name or brand, not a string of numbers.']],
  },
  {
    slug: 'answer-engine-optimisation', name: 'aeo-audit', type: 'steps', cols: 1, kicker: 'Audit',
    title: 'A 5-step AEO readiness audit', sub: 'A page that fails two or more of these is easy for answer engines to skip.',
    items: [['Direct answer first', 'Is the answer complete in the first paragraph?'], ['Question headings', 'Are H2s and H3s phrased as real questions?'], ['FAQ section and schema', 'Are common questions answered and marked up?'], ['Specific facts', 'Numbers, dates, and named examples, not generalities.'], ['Clear authorship', 'Who wrote it, and why they know the topic.']],
  },
  {
    slug: 'information-retrieval-seo', name: 'stages', type: 'steps', cols: 2, kicker: 'Where pages drop out',
    title: 'The four stages before a page is cited', sub: 'Find the stage where your page drops out, then fix that stage first.',
    items: [['Crawl and index', 'The page is fetched and stored. Check robots.txt, noindex, and canonicals.'], ['Retrieve', 'The page makes the shortlist. Use your buyers\' words and a clear topic.'], ['Rank', 'The page beats other candidates on depth, freshness, and evidence.'], ['Generate', 'The AI quotes your passage. Put a short, clear answer under each heading.']],
  },
  {
    slug: 'query-fan-out', name: 'fan-out', type: 'compare', accent: 1, kicker: 'Query fan-out',
    title: 'One question becomes many searches', sub: 'Example only: the pattern of sub-queries an AI system might run.',
    columns: [
      { title: 'The question', items: ['What is the best CRM for a small real estate team?'] },
      { title: 'Possible sub-queries', items: ['Best CRM for real estate agents', 'CRM pricing for small teams', 'Real estate CRM with lead follow-up', 'CRM that connects to property portals', 'Real estate CRM reviews'] },
    ],
  },
  {
    slug: 'retrieval-augmented-optimization', name: 'rag-pipeline', type: 'steps', cols: 2, kicker: 'Five checkpoints',
    title: 'Where content gets lost in a RAG system', sub: 'Check each one in order before you rewrite anything.',
    items: [['Reach', 'OAI-SearchBot and Googlebot can crawl it, and it is indexed.'], ['Chunk', 'Each section makes sense on its own.'], ['Match', 'It uses your buyers\' words and names entities clearly.'], ['Select', 'Specific, current, and backed by a source.'], ['Mention', 'Your brand appears on third-party sites too.']],
  },
]

// Vendor homepages, captured for the listicles. Images credit the vendor in the caption.
// Ubersuggest and SEOptimer are left out: both returned a Cloudflare bot check on 9 Dec 2026.
export const shots = [
  { slug: 'best-generative-engine-optimization-tools', name: 'google-search-console', url: 'https://search.google.com/search-console/about' },
  { slug: 'best-generative-engine-optimization-tools', name: 'bing-webmaster-tools', url: 'https://www.bing.com/webmasters/about' },
  { slug: 'best-generative-engine-optimization-tools', name: 'otterly-ai', url: 'https://otterly.ai/' },
  { slug: 'best-generative-engine-optimization-tools', name: 'peec-ai', url: 'https://peec.ai/' },
  { slug: 'best-generative-engine-optimization-tools', name: 'se-visible', url: 'https://visible.seranking.com/' },
  { slug: 'best-generative-engine-optimization-tools', name: 'semrush-ai', url: 'https://www.semrush.com/ai-seo/' },
  { slug: 'best-generative-engine-optimization-tools', name: 'ahrefs-brand-radar', url: 'https://ahrefs.com/brand-radar' },
  { slug: 'best-generative-engine-optimization-tools', name: 'scrunch', url: 'https://scrunch.com/' },
  { slug: 'best-generative-engine-optimization-tools', name: 'goodie', url: 'https://higoodie.com/' },
  { slug: 'best-generative-engine-optimization-tools', name: 'profound', url: 'https://www.tryprofound.com/' },
  { slug: 'best-off-page-seo-checker', name: 'google-search-console', url: 'https://search.google.com/search-console/about' },
  { slug: 'best-off-page-seo-checker', name: 'ahrefs', url: 'https://ahrefs.com/backlink-checker' },
  { slug: 'best-off-page-seo-checker', name: 'semrush', url: 'https://www.semrush.com/analytics/backlinks/' },
  { slug: 'best-off-page-seo-checker', name: 'moz-link-explorer', url: 'https://moz.com/link-explorer' },
  { slug: 'best-off-page-seo-checker', name: 'majestic', url: 'https://majestic.com/' },
  { slug: 'best-off-page-seo-checker', name: 'bing-webmaster-tools', url: 'https://www.bing.com/webmasters/about' },
  { slug: 'best-off-page-seo-checker', name: 'se-ranking', url: 'https://seranking.com/backlink-checker.html' },
  { slug: 'best-off-page-seo-checker', name: 'search-atlas', url: 'https://searchatlas.com/' },
]
