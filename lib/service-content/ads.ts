import type { ServicePageData } from '../service-pages'

// Paid search pages. "bing ads agency uk" came from a competitor's ranking pages (15 Dec 2026).
// Microsoft Advertising facts checked 15 Dec 2026 (Microsoft Advertising blog, April 2026, and industry coverage):
// ads run on Bing and partner search engines such as Yahoo, AOL, and DuckDuckGo, plus MSN, Outlook.com, and Edge
// through the Audience Network; Google Ads campaigns can be imported; LinkedIn profile targeting exists, with some
// expanded options still in pilot in certain markets. Keep claims hedged where availability varies.
// No invented results, cost-per-click figures, or prices.

export const adsPages: ServicePageData[] = [
  {
    slug: 'bing-ads-management',
    name: 'Bing Ads Management',
    title: 'Bing Ads Management: Microsoft Advertising Done Right',
    description: 'Bing Ads management for businesses: set up, import, and optimise Microsoft Advertising campaigns on Bing, Yahoo, DuckDuckGo, and the Microsoft network, with clear monthly reporting.',
    eyebrow: 'Bing Ads Management',
    h1: 'Bing Ads Management That Turns Clicks Into Customers',
    heroText: 'Microsoft Advertising reaches people your Google Ads miss, on Bing, Yahoo, DuckDuckGo, and across Microsoft’s network. I set up and manage your Bing Ads so every pound or dollar is tracked back to leads and sales.',
    cta: 'Get My Bing Ads Reviewed',
    whatHeading: 'What is Bing Ads management?',
    what: [
      'Bing Ads, now called Microsoft Advertising, is the pay-per-click platform behind ads on Bing and partner search engines such as Yahoo, AOL, and DuckDuckGo, plus placements across MSN, Outlook.com, and the Edge browser. Bing Ads management means planning, building, and running those campaigns so they bring profitable leads and sales, not just clicks.',
      'Many businesses copy their Google Ads into Microsoft Advertising once and forget about it. The import is a useful start, but the audience, competition, and settings are different. Campaigns that are adjusted for Microsoft’s network, with their own budgets, bids, and negative keywords, usually perform far better than a copy left alone.',
    ],
    forYou: [
      'You run Google Ads and want more leads from the same keywords elsewhere',
      'You imported your Google campaigns once and never checked them again',
      'You sell to businesses and want to reach people at work on Windows and Edge',
      'You spend on Bing Ads but can’t say which clicks become customers',
    ],
    includedHeading: 'What Bing Ads management includes',
    includedIntro: 'From a first audit to ongoing optimisation.',
    included: [
      { title: 'Account audit', body: 'Wasted spend, missing negative keywords, weak ads, and settings that don’t match your goals.' },
      { title: 'Campaign setup or import', body: 'New campaigns built properly, or your Google Ads imported and then adjusted for Microsoft’s network.' },
      { title: 'Keywords and negatives', body: 'Search terms reviewed regularly so budget goes to buyers, not irrelevant searches.' },
      { title: 'Ads and assets', body: 'Ad copy, sitelinks, callouts, and images written and tested for your offer.' },
      { title: 'Audience targeting', body: 'Location, device, schedule, and remarketing, plus LinkedIn profile targeting such as company or industry where it is available.' },
      { title: 'Conversion tracking', body: 'UET tag and conversion goals set up so you see leads and sales, not just clicks.' },
    ],
    process: [
      { title: 'Audit', body: 'Your current Bing and Google Ads, tracking, and landing pages.' },
      { title: 'Plan', body: 'Campaigns, budgets, targeting, and what success looks like, in writing.' },
      { title: 'Launch', body: 'Build or import, set up tracking, and test every conversion.' },
      { title: 'Optimise and report', body: 'Weekly checks, monthly reports in plain English, and changes based on real results.' },
    ],
    extraHeading: 'Why advertise on Bing if you already use Google?',
    extra: [
      'Google has the most searches, but not all of them. Microsoft’s network reaches people searching on Bing, Yahoo, DuckDuckGo, and other partners, and many people use Bing by default on Windows computers and the Edge browser, including at work.',
      'Because fewer advertisers compete there, some keywords can cost less than on Google. That varies by industry and changes over time, so the honest way to find out is a small, well-tracked test using your best Google keywords.',
    ],
    body: `## Bing Ads vs Google Ads

| | Microsoft Advertising | Google Ads |
| Where ads show | Bing, Yahoo, AOL, DuckDuckGo, MSN, Outlook.com, Edge | Google Search, YouTube, Gmail, Google's partner sites |
| Search volume | Smaller | Largest |
| Competition | Often fewer advertisers | Most advertisers |
| B2B targeting | LinkedIn profile targeting, where available | Google audiences and customer lists |
| Getting started | Import your Google Ads campaigns, then adjust | Build from scratch |

Most businesses that do well on Google Ads should test Microsoft Advertising too. Your landing pages still decide whether clicks become customers, so see how I approach [website design](/services/website-design) and [lead follow-up](/services/ai-automation).`,
    related: [
      { label: 'SEO consulting', href: '/services/seo-consulting' },
      { label: 'B2B SEO', href: '/services/seo-for-b2b' },
      { label: 'Website design', href: '/services/website-design' },
      { label: 'AI automation', href: '/services/ai-automation' },
    ],
    faqs: [
      { q: 'What is Bing Ads called now?', a: 'Bing Ads is now called Microsoft Advertising. It runs ads on Bing and partner search engines such as Yahoo, AOL, and DuckDuckGo, plus placements across Microsoft sites like MSN, Outlook.com, and the Edge browser.' },
      { q: 'Is Bing Ads worth it in addition to Google Ads?', a: 'Often, yes. Microsoft’s network reaches people your Google Ads miss, and some keywords can cost less because fewer advertisers compete. The best way to know for your business is a small, tracked test with your best-performing Google keywords.' },
      { q: 'Can I import my Google Ads campaigns into Bing Ads?', a: 'Yes. Microsoft Advertising can import campaigns, keywords, and ads from Google Ads. Treat the import as a starting point and then adjust bids, budgets, negatives, and targeting for Microsoft’s audience.' },
      { q: 'Can Bing Ads target by LinkedIn profile?', a: 'Microsoft Advertising offers LinkedIn profile targeting, such as company or industry, which is useful for B2B. Some expanded options are still being piloted in certain countries, so availability depends on your market.' },
      { q: 'How much should I spend on Bing Ads?', a: 'Start with a test budget big enough to get meaningful data on your most important keywords, then scale what brings leads at a cost you are happy with. You get the recommended budget and management fee in writing before anything starts.' },
      { q: 'How do you measure Bing Ads results?', a: 'With Microsoft’s UET tag and conversion goals for calls, forms, and sales, so reports show cost per lead and return on spend, not just clicks.' },
    ],
  },
]
