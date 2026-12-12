import type { Faq } from '@/components/sections/FaqBlock'

// Content for the newer service pages, rendered by components/services/ServiceDetail.tsx.
// Keywords from Ahrefs (US, 9 Dec 2026) are noted per page. Keep every claim true: no invented results, clients, or prices.

export interface ServicePageData {
  slug: string
  name: string
  title: string
  description: string
  eyebrow: string
  h1: string
  heroText: string
  cta: string
  whatHeading: string
  what: string[]
  forYou: string[]
  includedHeading: string
  includedIntro: string
  included: { title: string; body: string }[]
  process: { title: string; body: string }[]
  extraHeading?: string
  extra?: string[]
  extraList?: string[]
  /** Longer page-specific copy in the mini-markdown that components/blog/PostBody.tsx renders (headings, lists, tables, links). */
  body?: string
  related: { label: string; href: string }[]
  faqs: Faq[]
}

// gohighlevel expert 200/mo KD 9; gohighlevel consultant 100 KD 0; gohighlevel automation 150; gohighlevel crm setup 60.
const gohighlevel: ServicePageData = {
  slug: 'gohighlevel-expert',
  name: 'GoHighLevel Expert',
  title: 'GoHighLevel Expert: Hire a HighLevel Specialist',
  description: 'Hire a Go High Level expert for setup, CRM pipelines, funnels, calendars, workflows, AI, and automations. Built in your own account so every lead is captured, followed up, and tracked.',
  eyebrow: 'GoHighLevel Expert',
  h1: 'GoHighLevel Expert for Setup, Automations, and Follow-Up',
  heroText: 'I set up and fix GoHighLevel accounts so no lead is lost: pipelines, forms, calendars, funnels, workflows, and reporting, built around how your business actually sells.',
  cta: 'Get Your GoHighLevel Set Up',
  whatHeading: 'What a GoHighLevel expert does for you',
  what: [
    'A GoHighLevel expert sets up the CRM so every enquiry lands in the right pipeline, gets an instant reply, and is followed up until it books or says no. HighLevel can replace a stack of separate tools for forms, booking, email, SMS, funnels, and courses, but only if it is configured properly.',
    'Most accounts I see have the same problems: forms that create duplicate contacts, workflows that fire twice or not at all, calendars that don’t sync, and no clear view of where leads come from. I fix the foundations first, then build the automations on top.',
  ],
  forYou: [
    'You pay for GoHighLevel but still chase leads by hand',
    'Your workflows break, duplicate, or nobody knows what they do',
    'You want booking, reminders, and follow-up to run without you',
    'You are an agency that needs a reliable snapshot for clients',
  ],
  includedHeading: 'What’s included in a GoHighLevel setup',
  includedIntro: 'Every setup is scoped to your business, but most include these parts.',
  included: [
    { title: 'Account and sub-account setup', body: 'Business details, users, domains, phone numbers, email sending, and integrations configured correctly from day one.' },
    { title: 'Pipelines and stages', body: 'Sales pipelines that match how you actually sell, with clear stages and owners.' },
    { title: 'Forms, surveys, and calendars', body: 'Lead capture and booking that create clean contacts, tag them, and sync with your calendar.' },
    { title: 'Workflows and automations', body: 'Instant replies, follow-up sequences, appointment reminders, no-show recovery, and review requests.' },
    { title: 'Funnels and websites', body: 'Landing pages and funnels in HighLevel, or connected to your existing website.' },
    { title: 'Reporting and training', body: 'Dashboards that show leads by source and stage, plus a recorded walkthrough for your team.' },
  ],
  process: [
    { title: 'Audit', body: 'I review your current account, or map your sales process if you are starting fresh.' },
    { title: 'Plan', body: 'You get a written plan: pipelines, forms, workflows, and what each one does.' },
    { title: 'Build', body: 'I build and test every form, workflow, and calendar end to end.' },
    { title: 'Hand over', body: 'You get documentation, a training video, and a check-in after launch.' },
  ],
  extraHeading: 'Fixing an existing GoHighLevel account',
  extra: [
    'You don’t always need to start again. Often the fastest win is an audit that finds the workflows causing duplicate messages, the forms that skip the pipeline, and the triggers nobody remembers creating. I document what exists, fix what is broken, and remove what isn’t used.',
    'For agencies, I also build reusable snapshots: a tested set of pipelines, forms, and workflows you can load into each new client sub-account.',
  ],
  body: `## GoHighLevel services, one page each

Pick the job you need done. Each page explains what is included and how I work.

| Need | Service |
| A new account built properly | [GoHighLevel setup](/services/gohighlevel-setup) |
| Follow-up, reminders, and workflows | [GoHighLevel automation](/services/gohighlevel-automation) |
| A second opinion on an existing account | [GoHighLevel audit](/services/gohighlevel-audit) |
| Moving from HubSpot, Keap, or spreadsheets | [GoHighLevel migration](/services/gohighlevel-migration) |
| Connecting other tools | [GoHighLevel integration](/services/gohighlevel-integration) |
| AI replies, Voice AI, and AI Employee | [GoHighLevel AI](/services/gohighlevel-ai) |
| Ongoing help and fixes | [GoHighLevel support](/services/gohighlevel-support) |
| Selling courses or memberships | [GoHighLevel courses](/services/gohighlevel-courses) |
| Strategy before you build | [GoHighLevel consultant](/services/gohighlevel-consultant) |
| Agency snapshots, SaaS mode, white label | [Snapshots](/services/gohighlevel-snapshot), [SaaS mode](/services/gohighlevel-saas-mode), [white label](/services/gohighlevel-white-label) |

## How to hire a Go High Level expert

Before you hire anyone, ask these five questions:

1. **Can you show me a workflow you built and explain why each step is there?** A real expert explains the logic, not just the screens.
2. **How will you get access?** The safe answer is that you add them as a user with the permissions they need. Never share your agency owner login.
3. **What happens when a workflow fails?** Listen for testing, error alerts, and documentation.
4. **Who owns the work at the end?** You should own the account, the snapshots, and the documentation.
5. **What will this cost each month after setup?** A good expert explains [GoHighLevel pricing](/blog/gohighlevel-pricing), including usage fees, before you start.

## Safe access to your account

I work inside your account. You create a user for me with only the permissions the job needs, and you remove it when we finish. I don’t ask for card details, owner logins, or two-factor codes. If you are an agency, I can work in a single sub-account rather than the whole agency view.

## Do it yourself, or hire an expert?

| Do it yourself if | Hire an expert if |
| You have time to learn and test | Your leads are waiting while you learn |
| You need one form and one calendar | You need pipelines, workflows, and integrations together |
| Mistakes would cost little | A broken workflow would text hundreds of customers |
| You enjoy building systems | You would rather spend the time selling |

Many clients do both: I build the foundations and record walkthroughs, and their team takes over the day-to-day changes. If you want to learn it yourself, see my [training](/training) and the free [GoHighLevel setup checklist](/resources/gohighlevel-setup-checklist).`,
  related: [
    { label: 'GoHighLevel pricing', href: '/blog/gohighlevel-pricing' },
    { label: 'GoHighLevel setup', href: '/services/gohighlevel-setup' },
    { label: 'GoHighLevel automation', href: '/services/gohighlevel-automation' },
    { label: 'AI automation', href: '/services/ai-automation' },
    { label: 'Training', href: '/training' },
  ],
  faqs: [
    { q: 'What does a GoHighLevel expert do?', a: 'A GoHighLevel expert sets up and maintains HighLevel accounts: pipelines, forms, calendars, funnels, workflows, integrations, and reporting, so leads are captured, followed up, and tracked automatically.' },
    { q: 'How long does a GoHighLevel setup take?', a: 'A focused setup with pipelines, forms, a calendar, and core follow-up workflows usually takes one to three weeks, depending on how many funnels, integrations, and automations you need.' },
    { q: 'Can you fix my existing GoHighLevel account?', a: 'Yes. I audit the account, document what each workflow and form does, fix duplicates and broken triggers, and remove what is no longer used, before adding anything new.' },
    { q: 'Do you build GoHighLevel snapshots for agencies?', a: 'Yes. I build tested snapshots of pipelines, forms, and workflows that an agency can load into each new client sub-account.' },
    { q: 'Do you teach GoHighLevel?', a: 'Yes. Every setup includes a recorded walkthrough, and I also teach GoHighLevel as part of my training for students and teams.' },
    { q: 'Where can I hire a Go High Level expert?', a: 'Freelance sites such as Upwork, HighLevel’s own community, and specialists with their own sites. Whoever you choose, ask how they get access, how they test, and who owns the work afterwards.' },
  ],
}

// ai automation services 1,800/mo KD 3; ai automation agency 3,300 KD 6; ai automation consultant 600 KD 1;
// ai automation for small business 600; business process automation consultant 200 KD 0.
const aiAutomation: ServicePageData = {
  slug: 'ai-automation',
  name: 'AI Automation Services',
  title: 'AI Automation Services and Consultant',
  description: 'AI automation services for small businesses and marketing teams: lead follow-up, content workflows, reporting, and AI agents built with n8n, Make, Zapier, GoHighLevel, and AI models.',
  eyebrow: 'AI Automation',
  h1: 'AI Automation Services for Small Businesses and Marketing Teams',
  heroText: 'I build AI automations that take repeat work off your team: lead follow-up, content workflows, reporting, research, and customer replies, with a person checking what matters.',
  cta: 'Automate Your Busywork',
  whatHeading: 'What AI automation can do for your business',
  what: [
    'AI automation connects your tools and uses AI models to handle repeat tasks that used to need a person: reading an enquiry and routing it, drafting a reply, summarising a call, turning a brief into a first draft, or pulling numbers into a weekly report.',
    'The goal isn’t to remove people. It is to stop skilled people spending their week copying data between tools. Every automation I build has clear checks, so a human approves anything customer-facing until you trust it.',
  ],
  forYou: [
    'Your team repeats the same tasks every week',
    'Leads wait hours or days for a reply',
    'Reporting takes a day every month',
    'You want to use AI but don’t know where to start safely',
  ],
  includedHeading: 'AI automations I build',
  includedIntro: 'These are the workflows that save time fastest for most small businesses and marketing teams.',
  included: [
    { title: 'Lead capture and follow-up', body: 'Enquiries scored, tagged, routed to the CRM, and answered within minutes, day or night.' },
    { title: 'Content workflows', body: 'Briefs, first drafts, and social posts generated from your research and brand rules, ready for an editor.' },
    { title: 'Reporting', body: 'Ads, analytics, CRM, and search data pulled into one weekly report automatically.' },
    { title: 'Research agents', body: 'Competitor, review, and market monitoring summarised and delivered on a schedule.' },
    { title: 'Customer replies', body: 'AI-drafted answers to common questions, sent after approval or for low-risk topics only.' },
    { title: 'Internal operations', body: 'Onboarding checklists, invoices, document handling, and data entry between your tools.' },
  ],
  process: [
    { title: 'Map', body: 'We list the tasks your team repeats and pick the ones with the biggest time cost.' },
    { title: 'Design', body: 'I design each workflow, including where a person checks the output.' },
    { title: 'Build and test', body: 'Built in n8n, Make, Zapier, or GoHighLevel, and tested on real examples.' },
    { title: 'Monitor', body: 'Alerts for failures, logs of what ran, and a review after the first month.' },
  ],
  extraHeading: 'Tools I build with',
  extra: [
    'I choose tools to fit what you already use, rather than adding new subscriptions. Most builds use one of these:',
  ],
  extraList: [
    'n8n, Make, or Zapier to connect apps and run workflows',
    'OpenAI, Anthropic Claude, or Google Gemini models for writing, summarising, and classifying',
    'GoHighLevel or HubSpot as the CRM',
    'Google Sheets, Airtable, or a database for data',
    'Slack, WhatsApp, or email for alerts and approvals',
  ],
  body: `## Where AI automation pays off first

Most of my automation work falls into a few jobs. Each has its own page with what is included and what it costs to run.

**Answering and booking.** If calls and messages go unanswered, start with an [AI receptionist](/services/ai-receptionist) for the phone, an [AI chatbot](/services/ai-chatbots) for your website, or [WhatsApp automation](/services/whatsapp-automation) if that is where your customers message you. All three can book straight into your calendar with [AI appointment booking](/services/ai-appointment-booking).

**Following up.** Most lost leads simply never hear back. An [AI follow-up system](/services/ai-follow-up-system) chases new enquiries, open quotes, and no-shows, and stops the moment someone replies. For newsletters and nurture, see [email and SMS marketing](/services/email-sms-marketing).

**Connecting your tools.** When data is copied between apps by hand, [workflow automation](/services/workflow-automation) removes it. I build in [n8n](/services/n8n-automation), [Make](/services/make-automation), or [Zapier](/services/zapier-automation), and write [custom API integrations](/services/api-integration) when no connector exists.

**Voice agents.** For custom phone agents, I work with [Vapi](/services/vapi-integration) and [Retell AI](/services/retell-ai-setup). Read [AI voice agents](/services/ai-voice-agents) first to see which job you need.

## Start with one automation

I don't recommend automating everything at once. Pick the task that costs the most time or loses the most leads, automate it well, and measure it for a month. Then choose the next one.`,
  related: [
    { label: 'GoHighLevel expert', href: '/services/gohighlevel-expert' },
    { label: 'CRM setup', href: '/services/crm-setup' },
    { label: 'What is a marketing engineer?', href: '/blog/marketing-engineer' },
    { label: 'Training', href: '/training' },
  ],
  faqs: [
    { q: 'What are AI automation services?', a: 'AI automation services connect your business tools and use AI models to handle repeat tasks, such as replying to leads, drafting content, summarising calls, and building reports, with people checking the results that matter.' },
    { q: 'What can a small business automate with AI first?', a: 'Lead follow-up, appointment reminders, review requests, weekly reporting, and first drafts of content usually save the most time first, because they repeat every week and follow clear rules.' },
    { q: 'Is AI automation safe for customer messages?', a: 'Yes, if it is built with checks. I keep a person approving customer-facing messages until the output is reliable, and limit fully automatic replies to low-risk topics.' },
    { q: 'Which tools do you use for AI automation?', a: 'Usually n8n, Make, or Zapier for workflows, an AI model such as OpenAI, Claude, or Gemini, and your existing CRM, such as GoHighLevel or HubSpot.' },
    { q: 'What is the difference between an AI automation consultant and an agency?', a: 'A consultant maps your processes, designs the automations, and often builds them directly. An agency usually spreads the work across a team. With me you deal with the person designing and building the system.' },
  ],
}

// website design and development services 1,300/mo KD 1; small business website design 4,700 KD 13; web design consultant 350 KD 1.
const websiteDesign: ServicePageData = {
  slug: 'website-design',
  name: 'Website Design and Development',
  title: 'Website Design and Development Services',
  description: 'Website design and development for small businesses and service brands: fast, mobile-first sites built for SEO, AI search, and lead capture, with your CRM connected.',
  eyebrow: 'Website Design',
  h1: 'Website Design and Development Built to Bring In Leads',
  heroText: 'I design and build fast, mobile-first websites for small businesses and service brands, with SEO, AI search, and lead capture planned in from the start, not added later.',
  cta: 'Plan Your New Website',
  whatHeading: 'A website that does a job, not just looks good',
  what: [
    'Most small business websites look fine and do nothing: visitors arrive, can’t see what to do next, and leave. I design every page around one action, whether that is booking a call, requesting a quote, or buying, and make sure the enquiry goes straight into your CRM.',
    'Because I come from SEO, the structure, page speed, headings, and schema are planned before design starts. That is what lets a new site rank on Google and be cited by AI search, instead of needing an SEO rebuild a year later.',
  ],
  forYou: [
    'Your current site is slow, dated, or hard to edit',
    'Visitors come but don’t enquire',
    'You are launching a new business or service',
    'You want your site, CRM, and SEO to work together',
  ],
  includedHeading: 'What’s included',
  includedIntro: 'Scope depends on the size of the site, but every build covers these.',
  included: [
    { title: 'Strategy and structure', body: 'Your offer, audience, and the pages you need, mapped to what people search for.' },
    { title: 'Copy and messaging', body: 'Clear headlines and page copy written to convert, or edited from your drafts.' },
    { title: 'Design', body: 'A custom design that fits your brand and works on every screen size.' },
    { title: 'Development', body: 'Built on Next.js, WordPress, Webflow, or GoHighLevel, depending on who will edit it.' },
    { title: 'SEO and AI search foundations', body: 'Fast loading, clean URLs, titles, schema, and answer-first content.' },
    { title: 'Lead capture', body: 'Forms, booking, and tracking connected to your CRM and analytics.' },
  ],
  process: [
    { title: 'Discovery', body: 'We agree goals, pages, and the action each page should drive.' },
    { title: 'Structure and copy', body: 'Sitemap, wireframes, and page copy approved before design.' },
    { title: 'Design and build', body: 'You review the design, then I build and test it on real devices.' },
    { title: 'Launch and handover', body: 'Redirects, tracking, and a training video so you can edit it yourself.' },
  ],
  extraHeading: 'Which platform should your website use?',
  extra: [
    'The right platform depends on who will maintain the site and what it needs to do. I recommend one after discovery, not before.',
  ],
  extraList: [
    'Next.js: the fastest and most flexible option, best when a developer maintains it',
    'WordPress: easy editing and a huge plugin ecosystem, good for content-heavy sites',
    'Webflow: visual editing with clean code, good for marketing teams',
    'GoHighLevel sites and funnels: simplest when your CRM already lives in HighLevel',
  ],
  related: [
    { label: 'Sales funnel builder', href: '/services/sales-funnel-builder' },
    { label: 'Lead generation funnel', href: '/services/lead-generation-funnel' },
    { label: 'Landing page checklist', href: '/resources/landing-page-checklist' },
    { label: 'Technical SEO', href: '/services/seo-consulting/technical-seo' },
    { label: 'GoHighLevel expert', href: '/services/gohighlevel-expert' },
    { label: 'AI automation', href: '/services/ai-automation' },
    { label: 'GEO Readiness Checker', href: '/tools/geo-checker' },
  ],
  faqs: [
    { q: 'What is included in website design and development?', a: 'Strategy and page structure, copy, custom design, development on a platform such as Next.js, WordPress, Webflow, or GoHighLevel, SEO foundations, and lead capture connected to your CRM and analytics.' },
    { q: 'How long does it take to build a small business website?', a: 'A small business site of five to ten pages usually takes three to six weeks, depending on how quickly copy and feedback are ready.' },
    { q: 'Will my new website be SEO-friendly?', a: 'Yes. Structure, speed, titles, headings, schema, and redirects from your old site are planned before design starts, so the site is ready to rank and to be cited by AI search.' },
    { q: 'Can I edit the website myself?', a: 'Yes. I choose the platform based on who will edit it, and every launch includes a training video.' },
    { q: 'Do you redesign existing websites?', a: 'Yes. A redesign keeps what already ranks, redirects old URLs properly, and fixes what stops visitors from enquiring.' },
  ],
}

// online reputation management services 3,700/mo KD 18; reputation management services 3,500 KD 26;
// google review management 700 KD 6; reputation management consultant 250 KD 2. Never promise to remove genuine reviews.
const reputation: ServicePageData = {
  slug: 'reputation-management',
  name: 'Online Reputation Management',
  title: 'Online Reputation Management Services',
  description: 'Online reputation management for small businesses: more genuine Google reviews, fast professional replies, review monitoring, and search results that show your best side.',
  eyebrow: 'Reputation Management',
  h1: 'Online Reputation Management for Small Businesses',
  heroText: 'I help businesses earn more genuine reviews, reply to every review well, and make sure what people find when they search your name, on Google and in AI answers, is accurate and strong.',
  cta: 'Improve Your Reputation',
  whatHeading: 'What online reputation management covers',
  what: [
    'Online reputation management is everything that shapes what people see when they look you up: your Google reviews and rating, your replies, the results on the first page of Google for your name, and what AI tools say when someone asks about you.',
    'Done properly, it is mostly about earning more genuine reviews and answering every review well. I don’t buy reviews, write fake ones, or hide negative ones. That breaks Google’s rules, and in the United States the FTC’s rule on fake reviews makes it illegal. What works is a steady system that asks happy customers at the right moment.',
  ],
  forYou: [
    'You have fewer reviews than competitors',
    'A few bad reviews are dragging your rating down',
    'Reviews go unanswered for weeks',
    'Searching your name shows outdated or unhelpful results',
  ],
  includedHeading: 'What’s included',
  includedIntro: 'Most businesses need the first three. The rest depend on what your search results look like today.',
  included: [
    { title: 'Review generation system', body: 'Automated review requests by SMS and email after each job or purchase, to every customer, not just happy ones.' },
    { title: 'Review replies', body: 'Professional, on-brand replies to every review, with a clear process for negative ones.' },
    { title: 'Review monitoring', body: 'Alerts when a new review lands on Google, Facebook, or your industry sites.' },
    { title: 'Google Business Profile', body: 'A complete, accurate profile with services, photos, posts, and correct details.' },
    { title: 'Branded search results', body: 'Strong pages and profiles that rank for your name, so the first page shows your best information.' },
    { title: 'AI search reputation', body: 'Checks of what ChatGPT and AI Overviews say about you, and fixes to the sources they rely on.' },
  ],
  process: [
    { title: 'Audit', body: 'Your ratings, reviews, search results, and AI answers for your name.' },
    { title: 'Fix the basics', body: 'Profiles completed, details corrected, and old reviews answered.' },
    { title: 'Build the system', body: 'Automated review requests and alerts set up in your CRM.' },
    { title: 'Report monthly', body: 'New reviews, rating trend, response times, and search results.' },
  ],
  extraHeading: 'Can you remove negative reviews?',
  extra: [
    'Only when a review breaks the platform’s rules, such as spam, fake reviews, conflicts of interest, or offensive content. In those cases I document the problem and report it through the official process. Google decides, and there is no guaranteed removal.',
    'For genuine negative reviews, the best response is a calm, helpful public reply and a fix offline, followed by more genuine reviews from happy customers. A business with many recent reviews and thoughtful replies is trusted more than one with a perfect but thin rating.',
  ],
  extraList: [
    'Never offer incentives in exchange for reviews or for changing a review',
    'Don’t ask only happy customers. Review gating breaks Google’s policies',
    'Reply to every review, positive and negative, within a few days',
    'Never post reviews from staff, family, or yourself',
  ],
  related: [
    { label: 'Local SEO checklist', href: '/resources/local-seo-checklist' },
    { label: 'GoHighLevel automation', href: '/services/gohighlevel-automation' },
    { label: 'Local SEO', href: '/services/local-seo-specialist' },
    { label: 'GoHighLevel expert', href: '/services/gohighlevel-expert' },
    { label: 'AI citation monitoring', href: '/services/geo-consulting/citation-monitoring' },
    { label: 'How to rank in ChatGPT', href: '/blog/how-to-rank-in-chatgpt' },
  ],
  faqs: [
    { q: 'What is online reputation management?', a: 'Online reputation management shapes what people see when they look up your business: your reviews and rating, your replies, the first page of Google for your name, and what AI tools say about you.' },
    { q: 'How do I get more Google reviews?', a: 'Ask every customer at the right moment, usually right after a job or purchase, with a direct link to your review page sent by SMS or email. Automating the request means no customer is missed.' },
    { q: 'Can negative reviews be removed from Google?', a: 'Only if they break Google’s policies, such as spam, fake reviews, or offensive content, and Google makes the final decision. Genuine negative reviews can’t be removed, so reply professionally and earn more positive reviews.' },
    { q: 'Is buying reviews allowed?', a: 'No. Fake and paid reviews break Google’s rules, and in the United States the FTC’s rule on fake reviews makes them illegal. Reviews must come from real customers.' },
    { q: 'How long does reputation management take to work?', a: 'Replying to reviews and fixing profiles helps within days. A steady flow of new reviews usually changes your rating and how you compare with competitors over two to three months.' },
  ],
}

export const servicePages = { gohighlevel, aiAutomation, websiteDesign, reputation }
