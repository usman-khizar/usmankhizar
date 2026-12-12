// Free checklists shown on /resources/[slug]. Interactive: ticks are saved in the visitor's browser only.
// Written in Usman's own words. Keep every note factual; no promised results or invented statistics.

export interface ResourceItem {
  title: string
  note?: string
}

export interface ResourceChecklist {
  slug: string
  name: string
  title: string
  description: string
  category: 'GoHighLevel' | 'SEO' | 'AI search' | 'Conversion' | 'Email and SMS' | 'Social media'
  intro: string
  groups: { area: string; items: ResourceItem[] }[]
  related: { label: string; href: string }[]
  faqs: { q: string; a: string }[]
}

export const resourceChecklists: ResourceChecklist[] = [
  {
    slug: 'gohighlevel-setup-checklist',
    name: 'GoHighLevel Setup Checklist',
    title: 'GoHighLevel Setup Checklist: 40 Steps in 5 Stages',
    description: 'A free, interactive GoHighLevel setup checklist: 40 steps from account settings to pipelines, workflows, AI, and reporting. Tick each step and your progress is saved in your browser.',
    category: 'GoHighLevel',
    intro: 'The order I follow when I set up a GoHighLevel account. Work through the stages in order: automations built on a messy account break in messy ways.',
    groups: [
      {
        area: 'Stage 1: Account foundations',
        items: [
          { title: 'Fill in business details', note: 'Legal name, address, phone, time zone, and logo. Time zone errors break reminders.' },
          { title: 'Add users with the right roles', note: 'Give each person only the permissions they need. Turn on two-factor sign-in.' },
          { title: 'Connect your domain', note: 'For funnels, websites, and branded links.' },
          { title: 'Set up a dedicated sending domain', note: 'Add SPF, DKIM, and DMARC records so email reaches inboxes.' },
          { title: 'Buy or port a phone number', note: 'A local number for the area you serve, connected to the right users.' },
          { title: 'Register A2P 10DLC if you text the US', note: 'Unregistered texts from local numbers get filtered or blocked.' },
          { title: 'Connect Google and Facebook', note: 'Google Business Profile, Facebook page, and Instagram for messages and reviews.' },
          { title: 'Set wallet and usage limits', note: 'A recharge limit stops a broken workflow from draining your balance.' },
        ],
      },
      {
        area: 'Stage 2: Pipelines and CRM',
        items: [
          { title: 'Map your sales process on paper', note: 'From first contact to paid. Each stage should describe something that happened.' },
          { title: 'Build your pipeline stages', note: 'Five to seven stages is enough for most businesses.' },
          { title: 'Create the custom fields you will use', note: 'Only fields that drive a decision, a message, or a report.' },
          { title: 'Agree on a tag naming system', note: 'For example source-, interest-, status-. Write it down.' },
          { title: 'Set up forms that feed the pipeline', note: 'Each form creates or updates a contact and an opportunity.' },
          { title: 'Configure calendars', note: 'Service length, buffers, availability, and how late people can book.' },
          { title: 'Import existing contacts cleanly', note: 'Remove duplicates and fix phone formats before importing. Keep opt-outs.' },
          { title: 'Assign an owner to every lead', note: 'Round robin or by service. No lead without a person.' },
        ],
      },
      {
        area: 'Stage 3: Workflows and automation',
        items: [
          { title: 'Instant reply to new enquiries', note: 'A personal text or email within a minute or two of a form or call.' },
          { title: 'Missed call text back', note: 'A short text when a call goes unanswered, so the lead doesn’t ring a competitor.' },
          { title: 'New lead follow-up sequence', note: 'Several useful touches over the first days. Stop on any reply.' },
          { title: 'Booking confirmation', note: 'Confirm the time, the place, and what to bring.' },
          { title: 'Appointment reminders', note: 'For example the day before and an hour before, with an easy way to reschedule.' },
          { title: 'No-show follow-up', note: 'A kind message with a link to rebook.' },
          { title: 'Quote or proposal follow-up', note: 'Check in, answer common worries, then ask whether to keep it open.' },
          { title: 'Review request after the job', note: 'Ask happy customers for a Google review at the right moment.' },
          { title: 'Past customer reactivation', note: 'A respectful message to people who agreed to hear from you.' },
          { title: 'Test, publish, and document every workflow', note: 'Saved is not published. Test with your own contact and note what each workflow does.' },
        ],
      },
      {
        area: 'Stage 4: AI features',
        items: [
          { title: 'Decide which AI features you need', note: 'Start with one job, such as answering common questions. Check the per-use and monthly costs.' },
          { title: 'Write your AI knowledge base', note: 'Services, hours, prices you share, service areas, and policies, in short answers.' },
          { title: 'Set Conversation AI to suggestive mode first', note: 'It drafts replies and your team sends them, until you trust it.' },
          { title: 'Set rules for handing over to a person', note: 'Complaints, pricing talks, urgent requests, and anyone who asks for a human.' },
          { title: 'Connect AI to your calendar', note: 'So it can offer real times rather than asking people to call.' },
          { title: 'Test Voice AI with real calls', note: 'Noise, interruptions, accents, and questions it shouldn’t answer.' },
          { title: 'Review AI conversations weekly', note: 'Fix wrong answers in the knowledge base, not by arguing with the bot.' },
        ],
      },
      {
        area: 'Stage 5: Reporting and handover',
        items: [
          { title: 'Track lead sources', note: 'UTM tags and hidden form fields, so every contact shows where it came from.' },
          { title: 'Build a simple dashboard', note: 'New leads, booked calls, pipeline value, and won deals.' },
          { title: 'Set up a weekly summary', note: 'Sent to the owner automatically every Monday.' },
          { title: 'Turn on failure alerts', note: 'Know when a workflow errors or a message fails to send.' },
          { title: 'Record team walkthroughs', note: 'Short videos for each role on the screens they use.' },
          { title: 'Write down every automation', note: 'Name, trigger, what it does, and how to switch it off.' },
          { title: 'Book a review after 30 days', note: 'Look at real results and fix what people work around.' },
        ],
      },
    ],
    related: [
      { label: 'GoHighLevel setup service', href: '/services/gohighlevel-setup' },
      { label: 'GoHighLevel pricing', href: '/blog/gohighlevel-pricing' },
      { label: 'GoHighLevel automation', href: '/services/gohighlevel-automation' },
      { label: 'Hire a GoHighLevel expert', href: '/services/gohighlevel-expert' },
    ],
    faqs: [
      { q: 'How long does it take to set up GoHighLevel?', a: 'It depends on how many pipelines, workflows, and integrations you need, and whether data has to be cleaned and imported. A simple setup is much quicker than an agency build with several sub-accounts.' },
      { q: 'What should I set up first in GoHighLevel?', a: 'The foundations: business details, users, domain, email sending, phone number, and A2P registration if you text the US. Pipelines and workflows come after.' },
      { q: 'Is my checklist progress saved?', a: 'Yes, in your own browser on this device. Nothing is sent to me. Clearing your browser data or switching devices resets it.' },
    ],
  },
  {
    slug: 'seo-checklist',
    name: 'SEO Checklist',
    title: 'SEO Checklist: Technical, On-Page, Content, and Links',
    description: 'A free, interactive SEO checklist with 32 checks for technical SEO, on-page SEO, content, and links. Tick what is done and your progress is saved in your browser.',
    category: 'SEO',
    intro: 'The checks I run on every site before recommending anything else. Most ranking problems come from the basics, so start at the top.',
    groups: [
      {
        area: 'Setup and tracking',
        items: [
          { title: 'Verify the site in Google Search Console', note: 'Use a domain property so every version of the site is covered.' },
          { title: 'Submit an XML sitemap', note: 'And check it lists only pages you want indexed.' },
          { title: 'Set up analytics with conversions', note: 'Track enquiries, calls, and sales, not just visits.' },
          { title: 'Connect Bing Webmaster Tools', note: 'Bing results also feed some AI assistants.' },
        ],
      },
      {
        area: 'Technical SEO',
        items: [
          { title: 'Only one version of the site loads', note: 'http, https, www, and non-www should all end at one address.' },
          { title: 'Important pages are indexed', note: 'Check the Pages report in Search Console for excluded pages.' },
          { title: 'robots.txt doesn’t block key pages', note: 'A single wrong line can hide a whole site.' },
          { title: 'No broken internal links', note: 'Crawl the site and fix links that return 404.' },
          { title: 'Redirects are single hops', note: 'Chains slow pages and waste crawl budget.' },
          { title: 'Pages pass Core Web Vitals on mobile', note: 'Check the Core Web Vitals report and PageSpeed Insights.' },
          { title: 'Canonical tags point to the right URL', note: 'Especially on filtered, paginated, or duplicate pages.' },
          { title: 'Structured data is valid', note: 'Organization, LocalBusiness, Article, Product, or FAQ where it fits. Test it.' },
        ],
      },
      {
        area: 'On-page SEO',
        items: [
          { title: 'Each page targets one main topic', note: 'Two pages competing for the same search confuse Google.' },
          { title: 'Title tags are unique and specific', note: 'Main topic near the front, roughly 60 characters or fewer.' },
          { title: 'Meta descriptions invite the click', note: 'They don’t rank pages, but they win clicks.' },
          { title: 'One clear H1 per page', note: 'It should match what the searcher wanted.' },
          { title: 'Subheadings follow the questions people ask', note: 'Readers and AI both scan headings.' },
          { title: 'Images have descriptive alt text', note: 'And are compressed and sized for the page.' },
          { title: 'Key pages link to each other', note: 'Use descriptive anchor text, not “click here”.' },
          { title: 'URLs are short and readable', note: 'Lowercase, hyphens, no dates unless needed.' },
        ],
      },
      {
        area: 'Content',
        items: [
          { title: 'Every service or product has its own page', note: 'One page listing everything rarely ranks for anything.' },
          { title: 'Pages answer the question in the first lines', note: 'Then add the detail.' },
          { title: 'Content shows first-hand experience', note: 'Examples, photos, numbers, and opinions only you can give.' },
          { title: 'Authors are named with a short bio', note: 'Helps readers judge whether to trust the page.' },
          { title: 'Old content is updated or merged', note: 'Thin and outdated pages drag down the rest.' },
          { title: 'You know which pages bring enquiries', note: 'Improve those before writing new ones.' },
        ],
      },
      {
        area: 'Links and authority',
        items: [
          { title: 'You know who links to you', note: 'Search Console’s Links report is free.' },
          { title: 'Competitor links are reviewed', note: 'Find relevant sites that link to them but not to you.' },
          { title: 'Unlinked brand mentions are claimed', note: 'Ask sites that mention you to add a link.' },
          { title: 'No paid or spammy link schemes', note: 'They risk penalties and rarely last.' },
          { title: 'Business profiles are consistent', note: 'Same name, address, and phone everywhere.' },
          { title: 'You earn links with useful assets', note: 'Data, tools, guides, and checklists people want to cite.' },
        ],
      },
    ],
    related: [
      { label: 'SEO consulting', href: '/services/seo-consulting' },
      { label: 'Free schema generator', href: '/tools/schema-generator' },
      { label: 'Information retrieval SEO', href: '/blog/information-retrieval-seo' },
      { label: 'Off-page SEO checkers', href: '/blog/best-off-page-seo-checker' },
    ],
    faqs: [
      { q: 'What is an SEO checklist?', a: 'A list of the technical, on-page, content, and link checks that help a site get crawled, indexed, and ranked. It helps you find gaps before spending money on new content.' },
      { q: 'How often should I run through an SEO checklist?', a: 'Fully once a quarter, and the technical checks after any redesign, migration, or big content change.' },
      { q: 'Which SEO checks matter most?', a: 'Indexing comes first: if Google can’t index a page, nothing else matters. Then one clear topic per page, helpful content, and a fast, mobile-friendly site.' },
    ],
  },
  {
    slug: 'local-seo-checklist',
    name: 'Local SEO Checklist',
    title: 'Local SEO Checklist for Google Maps and Local Search',
    description: 'A free, interactive local SEO checklist with 20 checks for Google Business Profile, reviews, location pages, and citations. Your progress is saved in your browser.',
    category: 'SEO',
    intro: 'For businesses that serve customers in a place: shops, clinics, trades, restaurants, and firms. These are the checks that move you in Google Maps and local results.',
    groups: [
      {
        area: 'Google Business Profile',
        items: [
          { title: 'Claim and verify your profile', note: 'Make sure you, not a past agency, own it.' },
          { title: 'Choose the most accurate primary category', note: 'It is one of the strongest local signals.' },
          { title: 'Add relevant secondary categories', note: 'Only ones that describe real services.' },
          { title: 'Complete hours, including holidays', note: 'Wrong hours lose customers and trust.' },
          { title: 'List services with short descriptions', note: 'Use the words customers search for.' },
          { title: 'Upload real photos regularly', note: 'Your team, premises, and work, not stock images.' },
          { title: 'Post updates and offers', note: 'Shows the profile is active.' },
        ],
      },
      {
        area: 'Reviews',
        items: [
          { title: 'Ask every happy customer for a review', note: 'A short link, sent soon after the job.' },
          { title: 'Reply to every review', note: 'Thank people, and answer complaints calmly and helpfully.' },
          { title: 'Never buy or gate reviews', note: 'Fake reviews break Google’s rules and consumer law in many countries.' },
        ],
      },
      {
        area: 'Website',
        items: [
          { title: 'Name, address, and phone on every page', note: 'Usually in the footer, matching your profile exactly.' },
          { title: 'A page for each main service', note: 'With the area you serve mentioned naturally.' },
          { title: 'Location pages with real local detail', note: 'Not the same page with the town name swapped.' },
          { title: 'LocalBusiness structured data', note: 'Name, address, phone, hours, and geo coordinates.' },
          { title: 'An embedded map on the contact page', note: 'Helps visitors find you.' },
          { title: 'Click-to-call on mobile', note: 'Most local searches happen on phones.' },
        ],
      },
      {
        area: 'Citations and local links',
        items: [
          { title: 'Consistent listings on major directories', note: 'Apple Maps, Bing Places, Yelp, and industry sites.' },
          { title: 'Fix old or duplicate listings', note: 'Old addresses and phone numbers confuse search engines.' },
          { title: 'Earn local links', note: 'Local news, sponsorships, associations, and suppliers.' },
          { title: 'Track calls and direction requests', note: 'Google Business Profile shows these in Performance.' },
        ],
      },
    ],
    related: [
      { label: 'Local SEO specialist', href: '/services/local-seo-specialist' },
      { label: 'Reputation management', href: '/services/reputation-management' },
      { label: 'SEO checklist', href: '/resources/seo-checklist' },
    ],
    faqs: [
      { q: 'What is the most important local SEO factor?', a: 'A complete, accurate Google Business Profile with the right primary category, plus a steady flow of genuine reviews. Your website and citations support it.' },
      { q: 'Do I need a website for local SEO?', a: 'You can appear in Maps without one, but a site with clear service and location pages helps you rank for more searches and convert more visitors.' },
    ],
  },
  {
    slug: 'ai-search-checklist',
    name: 'AI Search (GEO) Checklist',
    title: 'AI Search Checklist: Get Cited by ChatGPT and Gemini',
    description: 'A free, interactive GEO and AEO checklist with 18 checks to help your brand get found and cited in ChatGPT, Perplexity, Gemini, and Google AI Overviews.',
    category: 'AI search',
    intro: 'AI assistants find pages through search, then quote the ones that answer clearly and come from trusted sources. These checks cover both halves.',
    groups: [
      {
        area: 'Can AI find you?',
        items: [
          { title: 'AI crawlers aren’t blocked', note: 'Check robots.txt for OAI-SearchBot, PerplexityBot, and Googlebot.' },
          { title: 'Key pages are indexed in Google and Bing', note: 'Many assistants search these indexes first.' },
          { title: 'Important text is in the HTML', note: 'Not only inside images, tabs that never load, or scripts.' },
          { title: 'An llms.txt file lists your best pages', note: 'Optional, cheap, and harmless.' },
        ],
      },
      {
        area: 'Will AI quote you?',
        items: [
          { title: 'Pages open with a direct answer', note: 'One or two sentences that answer the question on their own.' },
          { title: 'Headings match real questions', note: 'Use the words people type or say.' },
          { title: 'Facts are specific and dated', note: 'Prices, steps, and numbers with a source and a date.' },
          { title: 'Tables and lists for comparisons', note: 'Easy for people and machines to extract.' },
          { title: 'Original data or opinions', note: 'Something only you can say is more likely to be cited.' },
          { title: 'Structured data describes your business', note: 'Organization, Person, Product, FAQ where it fits.' },
        ],
      },
      {
        area: 'Will AI trust you?',
        items: [
          { title: 'Your brand is described the same way everywhere', note: 'Website, LinkedIn, directories, and profiles.' },
          { title: 'You are mentioned on sites AI already cites', note: 'Industry lists, reviews, Reddit, and news.' },
          { title: 'Authors have real profiles', note: 'Name, role, and links to other work.' },
          { title: 'Reviews on trusted platforms', note: 'Google, G2, Trustpilot, or your industry’s sites.' },
        ],
      },
      {
        area: 'Measure',
        items: [
          { title: 'Ask the assistants about your category', note: 'Note who gets mentioned and which pages are cited.' },
          { title: 'Track AI referrals in analytics', note: 'Look for chatgpt.com, perplexity.ai, and similar referrers.' },
          { title: 'Repeat monthly with the same questions', note: 'Answers change, so track the trend.' },
          { title: 'Check your brand with the free GEO checker', note: 'See how ready a page is for AI search.' },
        ],
      },
    ],
    related: [
      { label: 'Free GEO checker', href: '/tools/geo-checker' },
      { label: 'What is GEO?', href: '/blog/what-is-generative-engine-optimization' },
      { label: 'How to rank in ChatGPT', href: '/blog/how-to-rank-in-chatgpt' },
      { label: 'GEO consulting', href: '/services/geo-consulting' },
    ],
    faqs: [
      { q: 'What is the difference between SEO and GEO?', a: 'SEO helps pages rank in search results. GEO, generative engine optimisation, helps your brand get mentioned and cited in AI answers. Good SEO is usually the foundation for GEO.' },
      { q: 'Can I pay to appear in ChatGPT answers?', a: 'Not in normal answers. You improve your chances by being findable, clear, specific, and mentioned by sources the assistants trust.' },
    ],
  },
  {
    slug: 'landing-page-checklist',
    name: 'Landing Page Checklist',
    title: 'Landing Page Checklist: 18 Checks Before Launch',
    description: 'A free, interactive landing page checklist with 18 checks for the offer, copy, design, form, speed, and tracking, so paid and organic traffic turns into leads.',
    category: 'Conversion',
    intro: 'Run through this before you send a single paid click. A weak page makes every ad more expensive.',
    groups: [
      {
        area: 'Offer and message',
        items: [
          { title: 'The page has one goal', note: 'One action, such as book, buy, or download.' },
          { title: 'The headline names the result for a specific person', note: 'Not your company name or a slogan.' },
          { title: 'The page matches the ad or link that sent people', note: 'Same promise, same words.' },
          { title: 'The offer is clear', note: 'What they get, how, and when.' },
          { title: 'There is a reason to act now', note: 'Only if it is true, such as limited seats or a real deadline.' },
        ],
      },
      {
        area: 'Trust',
        items: [
          { title: 'Real proof near the call to action', note: 'Reviews, client names, or results you can show. Never invented.' },
          { title: 'Common objections are answered', note: 'Price, time, risk, and “will this work for me?”' },
          { title: 'A real person or business is visible', note: 'Name, photo, address, or contact details.' },
        ],
      },
      {
        area: 'Design and form',
        items: [
          { title: 'The call to action is visible without scrolling on a phone', note: 'And repeated further down.' },
          { title: 'The form asks only what you need', note: 'Every extra field costs sign-ups.' },
          { title: 'Buttons say what happens next', note: '“Get the checklist” beats “Submit”.' },
          { title: 'A thank-you page sets expectations', note: 'What happens next and when.' },
          { title: 'Text is easy to read on a phone', note: 'Good contrast, short paragraphs, large enough type.' },
        ],
      },
      {
        area: 'Speed and tracking',
        items: [
          { title: 'The page loads quickly on mobile data', note: 'Compress images and remove unused scripts.' },
          { title: 'Conversions are tracked', note: 'In analytics and in your ad platforms.' },
          { title: 'UTM tags reach the CRM', note: 'Hidden fields save the source on each lead.' },
          { title: 'You submitted the form yourself', note: 'And the lead arrived where it should.' },
          { title: 'Follow-up starts within minutes', note: 'A fast reply wins more conversations.' },
        ],
      },
    ],
    related: [
      { label: 'Sales funnel builder', href: '/services/sales-funnel-builder' },
      { label: 'Lead generation funnel', href: '/services/lead-generation-funnel' },
      { label: 'Free hook analyser', href: '/tools/hook-analyser' },
    ],
    faqs: [
      { q: 'What makes a good landing page?', a: 'One clear goal, a headline that names the result, an offer people want, real proof, a short form, and a fast page on mobile.' },
      { q: 'Should a landing page have navigation?', a: 'Usually not. Removing the menu keeps attention on the one action you want, though a link to your privacy policy should stay.' },
    ],
  },
  {
    slug: 'email-sms-marketing-checklist',
    name: 'Email and SMS Marketing Checklist',
    title: 'Email and SMS Marketing Checklist for Deliverability',
    description: 'A free, interactive email and SMS marketing checklist with 18 checks for deliverability, consent, sequences, and reporting, so your messages reach people and get replies.',
    category: 'Email and SMS',
    intro: 'Most email and text problems are setup problems. Fix these before writing your next campaign.',
    groups: [
      {
        area: 'Email deliverability',
        items: [
          { title: 'Send from your own domain', note: 'Not a Gmail, Yahoo, or Outlook address.' },
          { title: 'SPF and DKIM are set up', note: 'Your email platform shows which records to add.' },
          { title: 'A DMARC record is published', note: 'Start with a monitoring policy and tighten later.' },
          { title: 'One-click unsubscribe works', note: 'Test it yourself.' },
          { title: 'Spam complaints stay low', note: 'Google asks bulk senders to stay under 0.3%.' },
          { title: 'Inactive contacts are removed or paused', note: 'Sending to people who never open hurts delivery.' },
        ],
      },
      {
        area: 'SMS and consent',
        items: [
          { title: 'You have clear consent for texts', note: 'Separate from email consent, and recorded.' },
          { title: 'US local numbers are registered for A2P 10DLC', note: 'Unregistered traffic gets filtered.' },
          { title: 'Every text names your business', note: 'And offers a way to stop, such as replying STOP.' },
          { title: 'No texts at night', note: 'Respect the customer’s local time.' },
        ],
      },
      {
        area: 'Sequences',
        items: [
          { title: 'A welcome sequence for new subscribers', note: 'Deliver what you promised and introduce yourself.' },
          { title: 'Follow-up for new enquiries', note: 'Stops when they reply or book.' },
          { title: 'Reminders for bookings', note: 'Text works best for short reminders.' },
          { title: 'A review or referral request', note: 'Sent after a good experience.' },
          { title: 'A win-back message for lapsed customers', note: 'Then clean the list if they don’t respond.' },
        ],
      },
      {
        area: 'Copy and reporting',
        items: [
          { title: 'One call to action per message', note: 'Make the next step obvious.' },
          { title: 'Messages read like a person wrote them', note: 'Short, specific, and in your voice.' },
          { title: 'You track replies, clicks, and sales', note: 'Opens are less reliable than they used to be.' },
        ],
      },
    ],
    related: [
      { label: 'Email and SMS marketing', href: '/services/email-sms-marketing' },
      { label: 'AI follow-up system', href: '/services/ai-follow-up-system' },
      { label: 'Marketing automation', href: '/services/marketing-automation' },
    ],
    faqs: [
      { q: 'Why do my marketing emails go to spam?', a: 'Common reasons are missing SPF, DKIM, or DMARC records, sending from a free email address, old or bought lists, and a high complaint rate.' },
      { q: 'Do I need permission to send marketing texts?', a: 'In most countries, yes. Get clear consent for texts, record it, and include a way to opt out in every message.' },
    ],
  },
  {
    slug: 'social-media-checklist',
    name: 'Social Media Marketing Checklist',
    title: 'Social Media Marketing Checklist for Small Businesses',
    description: 'A free, interactive social media marketing checklist with 16 checks for profiles, content, engagement, and measurement on LinkedIn, Instagram, Facebook, and TikTok.',
    category: 'Social media',
    intro: 'Social media works when it is consistent and leads somewhere. These checks keep it focused on customers, not just likes.',
    groups: [
      {
        area: 'Profiles',
        items: [
          { title: 'Choose one or two main platforms', note: 'Where your customers already spend time.' },
          { title: 'Bios say what you do and for whom', note: 'Plus a clear next step.' },
          { title: 'Links go to a useful page', note: 'A booking page, offer, or checklist, not just the homepage.' },
          { title: 'Branding matches your website', note: 'Same name, photo, and description.' },
        ],
      },
      {
        area: 'Content',
        items: [
          { title: 'Content pillars are defined', note: 'Three or four topics you post about again and again.' },
          { title: 'The first line or second earns attention', note: 'Hooks matter more than design.' },
          { title: 'You show real work and real people', note: 'Behind the scenes, results, and lessons.' },
          { title: 'Posts are planned a week ahead', note: 'A simple calendar beats daily panic.' },
          { title: 'Long content is reused as short posts', note: 'One guide can become many posts.' },
        ],
      },
      {
        area: 'Engagement',
        items: [
          { title: 'Reply to comments and messages quickly', note: 'Conversations are where leads start.' },
          { title: 'Comment thoughtfully on others’ posts', note: 'Especially your ideal customers and partners.' },
          { title: 'Messages are routed to your CRM', note: 'So social leads get followed up too.' },
        ],
      },
      {
        area: 'Measure',
        items: [
          { title: 'Track leads, not only followers', note: 'Use UTM links and ask “how did you hear about us?”' },
          { title: 'Review top posts monthly', note: 'Make more of what works.' },
          { title: 'Test one change at a time', note: 'Format, hook, or posting time.' },
          { title: 'Keep a library of your best posts', note: 'Reuse them for new followers.' },
        ],
      },
    ],
    related: [
      { label: 'Free hook analyser', href: '/tools/hook-analyser' },
      { label: 'Optimise your LinkedIn profile', href: '/blog/how-to-optimise-linkedin-profile' },
      { label: 'Marketing automation', href: '/services/marketing-automation' },
    ],
    faqs: [
      { q: 'How often should a small business post on social media?', a: 'As often as you can keep up with good posts. A steady rhythm, such as a few times a week on one main platform, beats bursts followed by silence.' },
      { q: 'Which social media platform is best for business?', a: 'The one your customers use. LinkedIn suits B2B services, Instagram and TikTok suit visual and consumer brands, and Facebook still works well for many local businesses.' },
    ],
  },
]

export function getResource(slug: string) {
  return resourceChecklists.find((r) => r.slug === slug)
}

export function itemCount(r: ResourceChecklist) {
  return r.groups.reduce((n, g) => n + g.items.length, 0)
}
