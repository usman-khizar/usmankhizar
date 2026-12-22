import type { ServicePageData } from '../service-pages'

// Website migration SEO. "seo website migration agency services nyc" 200/mo US (competitor export, 22 Dec 2026).
// Migration facts checked 22 Dec 2026 against Google's site-move and Change of Address documentation.
// Remote service: never imply a New York office. No invented results, clients, or prices.

export const migrationPages: ServicePageData[] = [
  {
    slug: 'website-migration-seo-services',
    name: 'Website Migration SEO Services',
    title: 'Website Migration SEO Services: Move Without Losing Traffic',
    description: 'Website migration SEO services for redesigns, new domains, and platform changes. Redirect mapping, pre-launch checks, launch-day testing, and monitoring to protect your Google rankings.',
    eyebrow: 'Website Migration SEO',
    h1: 'Website Migration SEO Services That Protect Your Rankings',
    heroText: 'A new website should bring more customers, not wipe out the ones Google already sends you. I plan the redirects, check the new site before launch, and watch your traffic afterwards, so your move doesn’t become a rescue job.',
    cta: 'Protect My Migration',
    whatHeading: 'What are website migration SEO services?',
    what: [
      'Website migration SEO services protect your search traffic when you change your domain, platform, design, or page addresses. The work covers listing every page worth keeping, redirecting old addresses to the right new ones, checking the new site before it goes live, and fixing problems quickly after launch.',
      'Most migration losses come from a few avoidable mistakes: pages deleted because nobody checked their traffic, old addresses all sent to the homepage, a noindex tag left on from the test site, or content cut to suit a design. They’re cheap to prevent and slow to repair.',
    ],
    forYou: [
      'You’re redesigning your site and Google already brings you customers',
      'You’re moving platform, for example from WordPress to Shopify or Webflow',
      'You’re changing domain, rebranding, or merging two websites',
      'Your developer is great at building but says “SEO isn’t included”',
      'You’ve already moved, and traffic has dropped',
    ],
    includedHeading: 'What website migration SEO includes',
    includedIntro: 'Working alongside your developer or agency, before, during, and after launch.',
    included: [
      { title: 'Page and traffic inventory', body: 'Every address on the old site, with its traffic, enquiries, and links, so you know what must be protected.' },
      { title: 'Redirect map', body: 'Each valuable old page matched to its closest new page, one to one, without chains or a lazy redirect to the homepage.' },
      { title: 'Content and design check', body: 'A comparison of old and new pages, so titles, copy, and internal links that earn traffic aren’t lost in the redesign.' },
      { title: 'Pre-launch test', body: 'Indexing settings, canonicals, structured data, mobile, speed, forms, and tracking checked on the staging site.' },
      { title: 'Launch-day support', body: 'Redirects tested, sitemaps submitted, Search Console set up, and critical errors sent straight to your developer.' },
      { title: 'After-launch monitoring', body: 'Indexing, errors, rankings, and enquiries compared with your baseline, with clear fixes in order of importance.' },
    ],
    process: [
      { title: 'Baseline', body: 'Crawl the old site and record pages, rankings, links, traffic, and enquiries.' },
      { title: 'Map', body: 'Decide what to keep, merge, or retire, and write the redirect plan.' },
      { title: 'Test and launch', body: 'Check staging, agree a go or no-go list, and test the live site on the day.' },
      { title: 'Monitor', body: 'Watch closely in the first weeks, fix errors, and report against the baseline.' },
    ],
    extraHeading: 'When should SEO join a migration?',
    extra: [
      'Before the new design and page structure are approved. At that point, keeping a valuable page costs nothing. After launch, it can mean rebuilding the page, fixing redirects, and waiting for Google to process it all again.',
      'Already launched? Then speed matters. Old pages can often be recovered from backups, analytics, Search Console, and web archives, and missing redirects can be added. The sooner that happens, the better the chance of recovering.',
    ],
    body: `## Website migration SEO checklist

| Stage | Must be done |
| Before design | Export all old pages with traffic, enquiries, and links |
| Before build | Agree which pages stay, merge, or go, and approve the redirect map |
| On staging | Keep it out of Google, compare titles and copy, test forms |
| Launch day | Remove noindex and password blocks, test redirects, submit the sitemap |
| First week | Check errors, indexing, and tracking every day |
| First three months | Compare pages with the baseline, update important links |
| First year and beyond | Keep the redirects live |

## Types of website migration, and their risk

| Migration | SEO risk | Main thing to watch |
| Hosting only, same addresses | Low | Speed and downtime |
| Redesign, same addresses | Low to medium | Lost copy, titles, and links |
| New platform, new addresses | High | Redirect map |
| New domain | High | Redirects and Search Console's Change of Address tool |
| Merging sites | High | Deciding which page wins |
| All of these at once | Very high | Finding the cause when something drops |

Google's own [site move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) recommends changing one thing at a time where you can, avoiding redirects from many pages to one unrelated page, and keeping redirects for at least a year.

## Will I lose traffic during a migration?

Some movement is normal. Google says most pages on a small or medium site can take a few weeks to move, and larger sites take longer. Nobody can honestly promise zero change. Good planning reduces the risk, and a baseline means real problems are spotted in days instead of months.

## Website migration for New York and US businesses

I work remotely with businesses in New York City and elsewhere. That suits migrations well, because the work happens in your staging site, analytics, and project board. We agree launch-day cover for your time zone in writing before the date is set. Based in New York and need more than a migration? See [SEO services for New York businesses](/services/seo-services-new-york).

Planning a new site as well? I can handle the [website design](/services/website-design) and the SEO together.`,
    related: [
      { label: 'Website design', href: '/services/website-design' },
      { label: 'Technical SEO', href: '/services/seo-consulting/technical-seo' },
      { label: 'E-commerce SEO', href: '/services/ecommerce-seo' },
      { label: 'SEO consulting', href: '/services/seo-consulting' },
    ],
    faqs: [
      { q: 'What are website migration SEO services?', a: 'They protect your Google traffic when you change domain, platform, design, or page addresses. The work includes a page inventory, redirect map, pre-launch testing, launch support, and monitoring.' },
      { q: 'How do I migrate a website without losing SEO?', a: 'Record every page and its traffic, keep valuable content, redirect each old address to its closest new page, test the staging site, and monitor errors and rankings after launch.' },
      { q: 'How long does a website migration take to settle in Google?', a: 'Google says most pages on a small or medium site can take a few weeks to move. Larger sites and domain changes can take longer, and rankings may move around during that time.' },
      { q: 'How long should redirects stay in place?', a: 'Google recommends at least one year. Keeping them permanently is better for visitors and for links from other websites.' },
      { q: 'How much do website migration SEO services cost?', a: 'It depends on the number of pages, how many addresses change, and how much support you need at launch. After a short call you get a fixed scope and price in writing.' },
      { q: 'Can you help if traffic has already dropped after a migration?', a: 'Yes. The first step is comparing the old and new sites to find missing pages, broken redirects, blocked pages, or lost content, then fixing the most valuable pages first.' },
    ],
  },
]
