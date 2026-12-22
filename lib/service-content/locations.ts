import type { ServicePageData } from '../service-pages'

// City pages for an SEO consultant who works remotely. Keyword ideas came from a competitor's ranking pages
// (UK, 15 Dec 2026): seo consultant near me 250/mo, seo barnsley 100, seo agencies yorkshire 90,
// seo consultants in wakefield 50. The site says all SEO work is remote, so these pages must never imply an
// office, a local address, or in-person meetings. Each city section must be genuinely specific, not a template
// with the name swapped. Local facts here are broad and well known; add real client examples only when they exist.

const process = [
  { title: 'Audit', body: 'Your site, Google Business Profile, rankings, and the local competitors winning your searches.' },
  { title: 'Plan', body: 'The searches and pages that bring local customers, ranked by how soon they can pay off.' },
  { title: 'Build', body: 'Page fixes, new pages, Google Business Profile work, citations, and local links.' },
  { title: 'Report', body: 'Monthly rankings, calls, and enquiries in plain English, on a video call.' },
]

const included = [
  { title: 'Local SEO audit', body: 'Where you rank today across the areas you serve, and what is holding you back.' },
  { title: 'Google Business Profile', body: 'Categories, services, photos, posts, and a steady review system for the map pack.' },
  { title: 'Service and area pages', body: 'A page for each main service, and pages for the areas you genuinely cover.' },
  { title: 'Technical fixes', body: 'Speed, mobile, indexing, and structured data so Google can read every page.' },
  { title: 'Citations and local links', body: 'Consistent listings and links from local organisations, suppliers, and media.' },
  { title: 'AI search visibility', body: 'Clear, specific pages that ChatGPT and Google’s AI answers can quote.' },
]

const related = [
  { label: 'Local SEO', href: '/services/local-seo-specialist' },
  { label: 'SEO consulting', href: '/services/seo-consulting' },
  { label: 'SEO for roofers', href: '/services/seo-for-roofers' },
  { label: 'B2B SEO', href: '/services/seo-for-b2b' },
]

function remoteFaqs(city: string) {
  return [
    { q: `Do you have an office in ${city}?`, a: `No. I work with ${city} businesses remotely, by video call, email, and shared reports. Local SEO doesn’t need an office nearby: it needs someone who understands how people in your area search and what your local competitors are doing.` },
    { q: `How much does an SEO consultant in ${city} cost?`, a: 'It depends on how competitive your searches are and how much work you hand over. After a short call you get the scope and price in writing, as a one-time project or a monthly fee, before any work starts.' },
    { q: 'How long does local SEO take?', a: 'Google Business Profile and page fixes can bring more calls within a few months. Competitive city-wide terms usually take six months or more of steady work.' },
  ]
}

export const locationPages: ServicePageData[] = [
  {
    slug: 'seo-services-new-york',
    name: 'SEO Consultant for New York Businesses',
    title: 'SEO Services New York: Work With One Senior Consultant',
    description: 'SEO services for New York businesses from an independent internet marketing and SEO consultant. Local, technical, content, and AI search, delivered remotely with a written plan.',
    eyebrow: 'SEO Services · New York',
    h1: 'SEO Services for New York Businesses, Without the Agency Layers',
    heroText: 'New York is one of the hardest places to be found on Google. I help NYC businesses win the specific searches that bring customers, in the boroughs and markets they really serve. You work with me directly, not an account manager.',
    cta: 'Get My New York SEO Plan',
    whatHeading: 'What do SEO services for New York businesses include?',
    what: [
      'SEO services for New York businesses help you appear when people search Google, Google Maps, and AI tools for what you sell. That includes local SEO for neighborhoods and boroughs, pages for each service, technical fixes, content, reviews, and links from relevant sites.',
      'I’m an independent internet marketing and SEO consultant working remotely. I don’t have a New York office, and I won’t pretend to. What you get is one experienced person who plans the work, does it with you or your team, and explains what happened each month.',
    ],
    forYou: [
      'You’re a New York business paying for every lead through ads',
      'National brands and directories fill the first page for your main keyword',
      'You show up on Google Maps near your address but nowhere else you serve',
      'You’ve paid an agency and still can’t say what they did',
      'You sell nationally from New York and don’t need “near me” searches at all',
    ],
    includedHeading: 'What’s included in New York SEO services',
    includedIntro: 'Scoped to how your customers search, not a fixed package.',
    included,
    process,
    extraHeading: 'How to compete on Google in New York',
    extra: [
      'Don’t start with “lawyer New York” or “dentist NYC”. Those results are crowded with directories, publishers, and firms with years of links. Start where the need is precise: the service, the type of customer, the neighborhood, the language, or the urgency. Those searches are smaller, easier to win, and closer to a sale.',
      'Google Maps results change from block to block. A strong profile in Astoria may be invisible in Park Slope. So we agree which areas are worth winning, build evidence that you serve them, and measure from those places instead of from one search in your office.',
    ],
    body: `## Which SEO service does your New York business need?

| Your business | Where to start |
| Restaurant, clinic, salon, or shop | Google Business Profile, reviews, and neighborhood searches |
| Contractor or home service | Service pages, the boroughs you cover, and proof of completed work |
| Law, finance, or consulting firm | Pages for each type of case or client, expert content, and trusted mentions |
| Startup or software company | Comparison, use-case, and integration pages for buyers everywhere |
| Online shop | Category pages, product content, and technical SEO |

## Borough and neighborhood pages, done properly

A page for Brooklyn makes sense if you have customers, jobs, staff, or a location there. Fifty copies of one page with the neighborhood changed don't help anyone, and Google treats that kind of page as spam. I'd rather build four strong area pages than forty thin ones.

## Internet marketing consultant or SEO agency?

| | Independent consultant | Large agency |
| Who does the work | The person you spoke to | Often a team you haven't met |
| Best for | Small and mid-sized businesses that want senior attention | Large companies that need many people at once |
| Flexibility | Scope can change quickly | Usually fixed packages |
| Limit | One person's capacity | Cost, and layers of communication |

If you need ten people next month, hire an agency. If you want a clear plan and someone accountable for it, a consultant is often the better fit.

## Related work

Replacing your website? Protect your rankings first with [website migration SEO](/services/website-migration-seo-services). Want to know how AI tools describe you? See [GEO consulting](/services/geo-consulting). To understand the method before we talk, read the [SEO playbook](/blog/seo-playbook).`,
    related: [
      { label: 'Local SEO', href: '/services/local-seo-specialist' },
      { label: 'SEO consulting', href: '/services/seo-consulting' },
      { label: 'Website migration SEO', href: '/services/website-migration-seo-services' },
      { label: 'SaaS SEO', href: '/services/saas-seo' },
    ],
    faqs: [
      { q: 'Do you have an office in New York?', a: 'No. I work with New York businesses remotely, by video call, email, and shared reports. You deal directly with me, and we agree call times that suit your working day.' },
      { q: 'How much do SEO services in New York cost?', a: 'It depends on your competition, the size of your site, and how much work you hand over. After a short call you get the scope and price in writing, either as a one-time project or a monthly fee.' },
      { q: 'How long does SEO take in New York?', a: 'Improvements to existing pages and your Google Business Profile can show within a few months. Competitive citywide searches usually take six months or more, and some need much longer.' },
      { q: 'What does an internet marketing and SEO consultant do?', a: 'A consultant finds out how your customers search, decides which work will bring enquiries, fixes or guides the website and content, and reports on results. You get senior advice without an agency team.' },
      { q: 'Can a remote consultant do local SEO for NYC?', a: 'Yes. Local SEO relies on your location, service areas, reviews, and content, not the consultant’s address. Rankings can be checked from different parts of the city.' },
      { q: 'Can you guarantee a first-page ranking in New York?', a: 'No, and nobody honestly can. I can give you a written plan, clear priorities, and monthly reporting so you can judge progress.' },
    ],
  },
  {
    slug: 'seo-consultant-glasgow',
    name: 'SEO Consultant for Glasgow Businesses',
    title: 'SEO Consultant for Glasgow Businesses',
    description: 'A remote SEO consultant for Glasgow businesses: local SEO, Google Maps, and content that brings customers from across Glasgow and the surrounding towns. Plans in writing, monthly reports.',
    eyebrow: 'SEO Consultant · Glasgow',
    h1: 'SEO Consultant for Glasgow Businesses',
    heroText: 'Glasgow is Scotland’s biggest city and one of its most competitive search markets. I help Glasgow businesses rank on Google and Google Maps for the services they sell, in the parts of the city they serve.',
    cta: 'Get a Glasgow SEO Plan',
    whatHeading: 'SEO for Glasgow businesses',
    what: [
      'I am an independent SEO consultant who works remotely with businesses in Glasgow and across the UK. You deal with me directly, not an account manager, and you get a written plan before any work starts.',
      'Local search in Glasgow is competitive because the city has so many businesses chasing the same customers. Ranking takes more than a few keywords: a strong Google Business Profile, pages for each service, real reviews, and local signals that show Google you serve the areas you say you do.',
    ],
    forYou: [
      'You are a Glasgow business that wants more calls and enquiries from Google',
      'Competitors appear in the map pack and you don’t',
      'You have tried an agency before and never knew what they did',
      'You serve several parts of the city and nearby towns but only rank in one',
    ],
    includedHeading: 'What Glasgow SEO includes',
    includedIntro: 'Scoped to your business and the areas you serve.',
    included,
    process,
    extraHeading: 'Ranking across Glasgow, not just one postcode',
    extra: [
      'Google’s local results depend heavily on where the person searching is. A business in the city centre can rank well nearby and be invisible a few miles away in the Southside, the West End, or the East End. If you serve the wider area, including surrounding towns, we build pages and signals for the places you genuinely cover.',
      'Glasgow has strong hospitality, professional services, trades, and creative sectors. Each needs a different approach: hospitality relies on maps and reviews, professional firms on trust content and expertise, trades on service and area pages.',
    ],
    related,
    faqs: [
      ...remoteFaqs('Glasgow'),
      { q: 'Can you help a Glasgow business rank in nearby towns too?', a: 'Yes, where you genuinely serve them. We build useful pages for those areas with real details, jobs, or reviews, rather than copies with the town name swapped.' },
      { q: 'Is a remote SEO consultant as good as a local Glasgow agency?', a: 'For SEO, location matters less than skill and attention. What counts is understanding your local market and competitors, which comes from research and data, and having one person accountable for the work.' },
    ],
  },
  {
    slug: 'seo-consultant-leeds',
    name: 'SEO Consultant for Leeds Businesses',
    title: 'SEO Consultant for Leeds Businesses',
    description: 'A remote SEO consultant for Leeds and Yorkshire businesses: local SEO, B2B SEO, and content that brings leads from Leeds and across West Yorkshire. Plans in writing, monthly reports.',
    eyebrow: 'SEO Consultant · Leeds',
    h1: 'SEO Consultant for Leeds Businesses',
    heroText: 'Leeds is one of the UK’s biggest business centres outside London. I help Leeds businesses, from local trades to professional firms, rank for the searches that bring them customers.',
    cta: 'Get a Leeds SEO Plan',
    whatHeading: 'SEO for Leeds businesses',
    what: [
      'I am an independent SEO consultant who works remotely with businesses in Leeds and across Yorkshire. You work with me directly and get a written plan before any work starts.',
      'Leeds has a large professional services sector, including finance, law, and digital businesses, alongside retail, hospitality, and trades. That means two very different kinds of SEO: local search for businesses serving nearby customers, and B2B search for firms selling to other companies across the region and beyond.',
    ],
    forYou: [
      'You are a Leeds business that wants more leads from Google',
      'You are a professional or B2B firm competing with bigger names for the same searches',
      'You serve West Yorkshire but only show up near your own postcode',
      'You want SEO that is explained clearly and reported honestly',
    ],
    includedHeading: 'What Leeds SEO includes',
    includedIntro: 'Local SEO, B2B SEO, or both, depending on who your customers are.',
    included,
    process,
    extraHeading: 'Local SEO or B2B SEO for Leeds firms?',
    extra: [
      'If your customers come from nearby, like a dentist in Headingley or a plumber in Horsforth, local SEO and your Google Business Profile matter most. If you sell to other businesses across Yorkshire or the UK, like an accountancy or software firm, the work looks more like B2B SEO: expertise content, comparisons, and pages for each service and sector.',
      'Many Leeds firms need a mix of both. The plan starts by working out where your best customers actually come from.',
    ],
    body: `## Serving the wider Leeds area

Selling to other businesses rather than local customers? See how I approach [B2B SEO](/services/seo-for-b2b).

Many Leeds businesses also serve Bradford, Wakefield, Harrogate, and the towns between. If you do, see how I approach [SEO for Wakefield businesses](/services/seo-consultant-wakefield) and [Barnsley](/services/seo-consultant-barnsley), and we can plan pages for each area you genuinely cover.`,
    related,
    faqs: [
      ...remoteFaqs('Leeds'),
      { q: 'Do you work with B2B companies in Leeds?', a: 'Yes. B2B SEO focuses on the problems, services, and comparisons business buyers search for, and on turning that traffic into qualified enquiries.' },
      { q: 'Can you help a Leeds business rank across West Yorkshire?', a: 'Yes, for the areas you genuinely serve, with useful pages and local signals for each one rather than copies with the place name swapped.' },
    ],
  },
  {
    slug: 'seo-consultant-wakefield',
    name: 'SEO Consultant for Wakefield Businesses',
    title: 'SEO Consultant for Wakefield Businesses',
    description: 'A remote SEO consultant for Wakefield businesses: local SEO, Google Maps, and pages that bring customers from Wakefield, Ossett, Pontefract, Castleford, and nearby. Plans in writing.',
    eyebrow: 'SEO Consultant · Wakefield',
    h1: 'SEO Consultant for Wakefield Businesses',
    heroText: 'Wakefield businesses often serve a wide area across the district and beyond. I help them rank on Google and Google Maps in every town they actually cover, not just their own postcode.',
    cta: 'Get a Wakefield SEO Plan',
    whatHeading: 'SEO for Wakefield businesses',
    what: [
      'I am an independent SEO consultant who works remotely with businesses in Wakefield and across Yorkshire. You deal with me directly and see the plan in writing before anything starts.',
      'The Wakefield district covers several towns, including Ossett, Horbury, Pontefract, Castleford, and Normanton. Customers search by their own town, so a business that only targets "Wakefield" can miss much of its market.',
    ],
    forYou: [
      'You serve the whole district but only rank near your base',
      'You are a trade, service, or logistics business that wants more direct enquiries',
      'Bigger Leeds firms outrank you for searches in your own area',
      'You want an SEO plan you can understand',
    ],
    includedHeading: 'What Wakefield SEO includes',
    includedIntro: 'Scoped to your business and the towns you serve.',
    included,
    process,
    extraHeading: 'Covering the whole Wakefield district',
    extra: [
      'Wakefield sits close to the M1 and M62, and many local businesses, from trades to distribution and logistics firms, serve customers well beyond the city. We map where your work actually comes from, then build your Google Business Profile service areas and pages around those places.',
      'Smaller towns often have less competition than Leeds, so useful local pages for the places you serve can rank faster than city-wide terms.',
    ],
    related,
    faqs: [
      ...remoteFaqs('Wakefield'),
      { q: 'Can you help my business rank in Pontefract, Castleford, and Ossett?', a: 'Yes, if you genuinely serve them. Each town can have its own useful page with real jobs, reviews, or details, plus matching service areas on your Google Business Profile.' },
      { q: 'Why do Leeds businesses outrank me in Wakefield?', a: 'Often because they have stronger websites, more reviews, or more links. A focused plan on your profile, local pages, and local links can close that gap for searches in your own area.' },
    ],
  },
  {
    slug: 'seo-consultant-barnsley',
    name: 'SEO Consultant for Barnsley Businesses',
    title: 'SEO Consultant for Barnsley Businesses',
    description: 'A remote SEO consultant for Barnsley businesses: local SEO, Google Maps, and pages that bring customers from Barnsley, Penistone, Hoyland, Wombwell, and nearby. Plans in writing.',
    eyebrow: 'SEO Consultant · Barnsley',
    h1: 'SEO Consultant for Barnsley Businesses',
    heroText: 'Most Barnsley customers find local businesses on Google and Google Maps. I help Barnsley trades, shops, and service firms rank for the searches that bring in work.',
    cta: 'Get a Barnsley SEO Plan',
    whatHeading: 'SEO for Barnsley businesses',
    what: [
      'I am an independent SEO consultant who works remotely with businesses in Barnsley and across South Yorkshire. You deal with me directly and see the plan in writing first.',
      'Barnsley’s local search market is less crowded than nearby Sheffield or Leeds, which is good news: a business that gets the basics right, like a strong Google Business Profile, clear service pages, and steady reviews, can often move up faster than in a big city.',
    ],
    forYou: [
      'You are a Barnsley business that wants more calls from Google',
      'Sheffield or Leeds businesses show up for searches in your area',
      'You serve towns around Barnsley but only appear in one',
      'You want straightforward SEO without long contracts or jargon',
    ],
    includedHeading: 'What Barnsley SEO includes',
    includedIntro: 'Scoped to your business and the towns you serve.',
    included,
    process,
    extraHeading: 'Barnsley and the towns around it',
    extra: [
      'The Barnsley area includes towns and villages like Penistone, Hoyland, Wombwell, Cudworth, and Royston. People often search by their own town, so we build your Google Business Profile service areas and useful pages for the places you genuinely serve.',
      'For trades and home services, the map pack brings most calls. For retailers and hospitality, reviews and photos do much of the work. The plan focuses on whichever brings your customers.',
    ],
    related,
    faqs: [
      ...remoteFaqs('Barnsley'),
      { q: 'Is SEO worth it for a small Barnsley business?', a: 'Often, yes. Local competition is lower than in big cities, so fixing your Google Business Profile, service pages, and reviews can bring more calls relatively quickly.' },
      { q: 'Can you help me rank in towns around Barnsley?', a: 'Yes, for towns you genuinely serve, with service areas on your Google Business Profile and useful local pages rather than copies with the town name swapped.' },
    ],
  },
]
