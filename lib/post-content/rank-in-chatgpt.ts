// Guide: how to rank in ChatGPT. Rendered by PostBody.
// OpenAI crawler and ChatGPT search facts were read on OpenAI's own pages on 8 December 2026:
// developers.openai.com/api/docs/bots and help.openai.com/en/articles/9237897-chatgpt-search.
// Keyword cluster from Ahrefs (US): "how to rank in chatgpt" 1,000/mo, KD 5; "chatgpt seo" 1,000/mo, KD 12.

export const rankInChatgpt = `To rank in ChatGPT, first make sure OpenAI's search crawler (OAI-SearchBot) can reach your site, because ChatGPT search only shows sites it is allowed to crawl. Then make your pages the easiest source to quote: answer the question in the first two sentences, add specific facts, and keep pages current. Finally, get your brand mentioned on the third-party sites ChatGPT already trusts in your category. There is no way to pay for a place in ChatGPT's answers. OpenAI says placement is not guaranteed and that it ranks results using multiple factors. ([OpenAI Help](https://help.openai.com/en/articles/9237897-chatgpt-search))

This guide covers how ChatGPT chooses sources, the eight steps that improve your chances, and how to measure whether it is working.

## What "ranking in ChatGPT" actually means

ChatGPT doesn't show a list of ten results. When it searches the web, it writes an answer and adds citations to the sources it used. So "ranking" in ChatGPT means one of three things:

- **Being cited:** your page is linked as a source under the answer.
- **Being mentioned:** your brand is named in the answer, with or without a link.
- **Being recommended:** your brand is suggested when someone asks for the best option in your category.

The third matters most for revenue. It also depends on the first two, because ChatGPT recommends brands it finds described clearly and consistently across the web.

## How ChatGPT finds and chooses sources

According to OpenAI, ChatGPT search rewrites the user's question into more targeted searches, sometimes sends them to search partners, and then writes an answer with citations. ([OpenAI Help](https://help.openai.com/en/articles/9237897-chatgpt-search)) OpenAI also runs three separate bots, and each one does a different job:

| Bot | What it does | What blocking it means |
| OAI-SearchBot | Finds pages to show in ChatGPT search answers | Your site won't be shown in ChatGPT search answers |
| GPTBot | Collects content that may be used to train OpenAI models | Signals your content shouldn't be used for training. It does not affect search |
| ChatGPT-User | Visits a page when a user asks ChatGPT about it | Not used to decide what appears in search |

Source: [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots).

Two details from OpenAI's documentation catch out a lot of websites:

- **You can block training but stay in search.** Each setting is independent, so you can allow OAI-SearchBot and disallow GPTBot.
- **Changes are not instant.** OpenAI says it can take about 24 hours for its systems to pick up a robots.txt change.

## Which sources does ChatGPT cite most?

Studies disagree on the exact numbers, because AI answers change often and each study measures differently. A Profound analysis of 30 million citations from August 2024 to June 2025 found Wikipedia was ChatGPT's most cited source (47.9% by that study's measure), with Reddit at 11.3%. ([Search Engine Roundtable](https://www.seroundtable.com/chatgpt-google-aio-sources-39578.html)) Later studies from other vendors reported those shares falling as ChatGPT leaned more on original and primary sources.

The pattern that holds across studies: ChatGPT favours sources that are **specific, well known, and easy to quote**. For most businesses, that means two jobs. Make your own pages quotable, and get described accurately on the sites ChatGPT already uses in your category.

## How to rank in ChatGPT: 8 steps

![Infographic: 8 steps to get cited by ChatGPT, from allowing OAI-SearchBot to keeping pages updated](/blog-images/how-to-rank-in-chatgpt/rank-in-chatgpt-steps.jpg)
The eight steps at a glance.

### 1. Let OAI-SearchBot crawl your site

Open yourdomain.com/robots.txt and check that OAI-SearchBot isn't blocked. Also check your firewall or CDN. Some security settings block AI bots by default. A safe starting point looks like this:

- User-agent: OAI-SearchBot / Allow: /
- User-agent: GPTBot / Disallow: / (only if you don't want your content used for training)

If you already block AI bots for a reason, block GPTBot and leave OAI-SearchBot allowed.

### 2. Make sure your pages rank in normal search too

ChatGPT search pulls candidate pages from search, so a page that nobody can find in a regular search engine is unlikely to be cited. Fix the basics first: indexable pages, clear titles, internal links, and fast loading. Submit your sitemap to [Bing Webmaster Tools](https://www.bing.com/webmasters) as well as Google Search Console. Bing's index powers Microsoft Copilot and several other AI search products.

### 3. Answer the question in the first two sentences

AI engines lift sentences, not whole pages. Put a direct, complete answer at the top of every page and every section, then explain. If your page needs four paragraphs to get to the point, ChatGPT will quote a page that doesn't. My guide to [answer engine optimisation](/blog/answer-engine-optimisation) covers this structure in detail.

### 4. Add facts nobody else has

Generic pages repeat what every other page says, so ChatGPT has no reason to cite you over them. Original details give it one:

- Your own numbers: prices, timelines, results, survey data.
- Named examples, tools, and methods.
- Dates, so readers and AI tools can see the information is current.
- Clear definitions of terms in your niche.

### 5. Use question-style headings and short sections

Write subheadings the way people ask ChatGPT questions: "How much does X cost?", "Is X worth it?", "X vs Y". Keep sections short and self-contained so each one can be quoted on its own. Add an FAQ section with three to six real customer questions.

### 6. Make your brand easy to understand everywhere

ChatGPT recommends brands it can describe confidently. Use the same name, the same one-line description, and the same list of services on your website, LinkedIn, Google Business Profile, directories, and social profiles. Add Organization or Person schema to your site so search engines can connect them.

### 7. Earn mentions on the sites ChatGPT already cites

Ask ChatGPT ten buying questions in your category and note every source it links to. Those are your targets: industry publications, comparison and "best of" articles, review platforms, Reddit threads, and podcasts. A mention in an article ChatGPT already cites can do more than a new page on your own site.

### 8. Keep important pages updated

Out-of-date pages lose citations to fresher ones. Review your most important pages every quarter, update numbers and examples, and show a "last updated" date.

## How to check if you appear in ChatGPT

1. **Ask ChatGPT directly.** Write 20 to 25 questions a buyer would ask, run them with search turned on, and record whether you are named or cited. Repeat monthly, because answers change between runs.
2. **Check your analytics.** In Google Analytics, look for referral traffic from chatgpt.com.
3. **Use a tracking tool.** Tools like Peec AI, Otterly.AI, Semrush, and Ahrefs Brand Radar run your prompts automatically and compare you with competitors. See my list of the [best generative engine optimization tools](/blog/best-generative-engine-optimization-tools).

## Common mistakes that keep sites out of ChatGPT

- Blocking every AI bot in robots.txt or the CDN, including OAI-SearchBot.
- Hiding the answer below a long introduction.
- Publishing pages with no specific facts, examples, or dates.
- Describing the business differently on every platform.
- Expecting ChatGPT results from a new site that has no search visibility yet.
- Buying "guaranteed ChatGPT ranking" services. OpenAI says placement is not guaranteed.

## How long does it take to show up in ChatGPT?

Robots.txt changes take about a day to register, according to OpenAI. Content and mention changes usually take weeks to months to show in answers, because ChatGPT has to find the pages and other sources have to start describing you. Pages that already rank well tend to be cited sooner.

## The short version

Ranking in ChatGPT is mostly good SEO done properly: crawlable pages, direct answers, original facts, and a brand that other trusted sites talk about. To check whether a page is structured for AI search, try my free [GEO Readiness Checker](/tools/geo-checker). Teams that run this work as a system often have a [marketing engineer](/blog/marketing-engineer) building it. If you want help getting your business cited, see my [GEO consulting](/services/geo-consulting) service or [get in touch](/contact).`
