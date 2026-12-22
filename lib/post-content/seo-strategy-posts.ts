import type { FullPost } from '../posts'

// SEO strategy cluster. Topic ideas came from a competitor's top-pages export (22 Dec 2026); every article is written from scratch.
// US volumes from that export: seo easy 1.1K, seo tactics 900, seo website changes 250, low hanging fruits seo 200, seo playbook 150, seo hack 100.
// Written as advice, not case studies: never add invented results, clients, or "I did X and got Y" claims.
// Google facts checked 22 Dec 2026: AI optimisation guide, spam policies, link best practices, and I/O 2026 coverage.

const base = { author: 'Usman Khizar', date: '2026-12-22' }

export const seoStrategyPosts: FullPost[] = [
  {
    ...base,
    slug: 'search-engine-optimization',
    title: 'Search Engine Optimization: What SEO Is and How It Works in 2027',
    teaser: 'A plain-English guide to search engine optimization: how Google crawls, ranks, and answers, the four parts of SEO, and what to do in your first 90 days.',
    category: 'SEO',
    readTime: '6 min read',
    content: `Search engine optimization (SEO) is the work of making your website easy to find, understand, and trust, so it appears when people search for what you offer. That now includes Google's normal results, Google Maps, AI Overviews and AI Mode, and assistants like ChatGPT.

You don't pay for each click, unlike ads. You pay with time and effort, and good pages can keep bringing visitors for months or years.

## How search engines work

A page has to pass every one of these stages. Most SEO problems are a failure at one of them.

| Stage | What happens | What stops you |
| Crawling | A bot finds your page by following links or reading your sitemap | No internal links, blocked in robots.txt, server errors |
| Indexing | The search engine processes the page and decides whether to store it | A noindex tag, duplicate content, very thin pages |
| Ranking | Stored pages are ordered for a specific search | Wrong intent, weak content, little authority |
| Answering | Google may write an AI answer and link to sources | Vague text, no clear answer, no original information |

This order matters. If a page isn't indexed, rewriting its title won't help. Always find the stage that is failing first. I explain that method in [information retrieval SEO](/blog/information-retrieval-seo).

## The four parts of SEO

### 1. Technical SEO

Technical SEO makes sure search engines can reach, load, and read your site. The basics are a working sitemap, clean internal links, one main address for each page, a site that works on phones, and reasonable speed. Most small sites need this fixed once and then checked regularly.

### 2. On-page SEO

On-page SEO is what is on the page: the title, headings, copy, images, and links. The goal is to answer one main search better than the pages already ranking. Look at the current results before you write. If they are all product pages, a blog post is unlikely to win.

### 3. Content

Content is how you cover the questions your customers ask before, during, and after buying. One useful page for each real need beats ten pages for ten versions of the same keyword.

### 4. Authority

Authority is evidence from outside your site: links, reviews, mentions, and a brand people search for by name. You earn it with work worth referring to, partnerships, press, and reviews. Buying links to improve rankings breaks Google's spam policies.

## What search intent means

Search intent is the reason behind a search. It decides what kind of page can rank.

| Intent | Example search | Page that fits |
| Learn | what is technical seo | Guide or explainer |
| Compare | semrush vs ahrefs | Comparison |
| Buy or hire | seo consultant for dentists | Service page |
| Find a place | dentist open saturday near me | Google Business Profile and location page |
| Go to a site | google search console login | That brand's own page |

If you're a small business, start with the buy, hire, and compare searches. They have less traffic, but the people behind them are closest to becoming customers.

## Has AI search replaced SEO?

No. Google's own guide to its AI features says the same foundations apply, and that you don't need special files or markup to appear. AI answers are built from pages the search system can find and trust.

What has changed is which content is worth making. A generic definition can be answered without a click. Your own data, prices, process, photos, opinions, and experience can't be copied from another page. That is what gives people, and AI systems, a reason to use you as the source. For the differences in detail, read [GEO vs SEO](/blog/geo-vs-seo).

## A 90-day SEO plan for a small business

1. **Week 1: measure.** Set up Google Search Console and analytics, and make sure calls and forms are tracked.
2. **Weeks 2 to 3: remove blockers.** Check that your important pages are indexed, linked, mobile-friendly, and not duplicated.
3. **Weeks 3 to 5: fix money pages.** Give each main service or product its own page, with a clear title, proof, prices or how pricing works, and a way to contact you.
4. **Weeks 5 to 8: improve what almost ranks.** Use the [low-hanging fruit SEO](/blog/low-hanging-fruit-seo) method on pages already getting impressions.
5. **Weeks 8 to 12: publish and promote.** Answer the most common buying questions, collect reviews, and earn your first relevant links.

## How long does SEO take?

Small fixes to pages that already rank can show within weeks. New pages on a newer site often take several months, and competitive searches can take longer. It depends on your starting point, your competition, and how consistently you work. Anyone promising a fixed ranking by a fixed date is guessing.

## How to measure SEO

Watch four numbers: indexed pages, non-brand clicks, enquiries or sales from organic search, and the position of a short list of important keywords. Rankings explain why the business numbers move. They aren't the goal.

## Do it yourself or hire someone?

Do it yourself if you have a small site, a few hours each week, and low competition. Get help if you're losing traffic, moving site, competing in a hard market, or too busy to be consistent. If you want a clear plan before spending more, see my [SEO consulting service](/services/seo-consulting).`,
    faqs: [
      { q: 'What is search engine optimization in simple terms?', a: 'Search engine optimization is improving your website so people find it when they search. You make it easy to crawl, answer the search better than others, and earn trust through links, reviews, and mentions.' },
      { q: 'What are the four types of SEO?', a: 'Technical SEO, on-page SEO, content, and authority or off-page SEO. Local SEO uses all four, plus a Google Business Profile, to rank in a specific area.' },
      { q: 'Is SEO still worth it with AI search?', a: 'Yes, for most businesses. Google says the same SEO foundations apply to its AI features. Generic content is losing value, but pages with original information, clear answers, and a real offer still matter.' },
      { q: 'How long does SEO take to work?', a: 'Fixes to pages that already rank can show within weeks. New pages and competitive searches usually take several months or longer, depending on your site and your competitors.' },
      { q: 'Can I do SEO myself?', a: 'Yes. A small site can go far with Search Console, one good page per service, clear titles, internal links, and steady reviews. Get help for migrations, traffic drops, or competitive markets.' },
    ],
  },
  {
    ...base,
    slug: 'seo-easy-wins',
    title: 'SEO Made Easy: 9 Simple Wins You Can Do Without an Expert',
    teaser: 'SEO is easy when you do the simple jobs in the right order. Nine beginner-friendly wins, how long each takes, and the hard parts to leave for later.',
    category: 'SEO',
    readTime: '5 min read',
    content: `SEO is easy to start and hard to master. The simple jobs, such as clear titles, one page per service, internal links, and a complete Google Business Profile, need no technical skill. And many small business sites still haven't done them.

Here are nine of them, in the order I'd do them on a new site.

## The 9 easy SEO wins at a glance

| Win | Time needed | Skill needed |
| Set up Google Search Console | 15 minutes | None |
| Check your main pages are indexed | 15 minutes | None |
| Rewrite five page titles | 1 hour | Low |
| Give each service its own page | 1 to 2 hours per page | Low |
| Answer the question at the top | 10 minutes per page | None |
| Add internal links | 1 hour | Low |
| Complete your Google Business Profile | 1 hour | None |
| Ask for reviews | 10 minutes a week | None |
| Update old pages | 1 hour per page | Low |

## 1. Set up Google Search Console

Search Console is free and shows the real searches your site appears for. Verify your site, submit your sitemap, and wait a few days for data. Without it, you're guessing.

## 2. Check that Google has indexed your pages

Paste your most important page addresses into the URL Inspection tool. If one isn't on Google, the tool gives a reason. Look for a noindex tag, a redirect, or a page nothing links to. A page that isn't indexed can't rank, so do this before you improve anything else.

## 3. Write titles people understand

Your title should say what the page offers and who it's for. "Home" or "Services" says nothing.

- Weak: "Services | Smith & Co"
- Better: "Emergency Boiler Repair in Leeds | Smith & Co"

Put the main phrase near the front and make every title on your site different.

## 4. Give each service its own page

One page listing twelve services rarely ranks for any of them. Build a page for each service you want customers for, with what's included, who it's for, what it costs or how you price it, proof, and a way to get in touch.

## 5. Put the answer first

If someone searches a question, answer it in the first two sentences and then explain. Readers get what they came for, and search engines and AI tools can find the answer easily.

## 6. Link your pages together

When you mention a service in a blog post, link to that service page with words that describe it. "Boiler repair service" is better than "click here". Every important page should have at least a few links from related pages.

## 7. Complete your Google Business Profile

If you serve a local area, this may matter more than your website at first. Pick the most accurate main category, list your services, add real photos, and keep your hours correct.

## 8. Ask every happy customer for a review

Send the review link soon after the job, while it's fresh. Ask everyone, not only the people you expect to be positive, and never pay for reviews. Here is how to use them well: [customer reviews for SEO](/blog/customer-reviews-for-seo).

## 9. Improve old pages before writing new ones

A page that already gets some impressions is closer to ranking than one that doesn't exist. Fix facts that are out of date, add missing answers, and improve the title. The full method is in [low-hanging fruit SEO](/blog/low-hanging-fruit-seo).

## What isn't easy about SEO

Being honest about this saves money. These jobs are hard, and shortcuts tend to backfire:

- Ranking for broad, competitive keywords on a new site
- Earning links from trusted websites
- Moving a site without losing traffic
- Finding out why traffic suddenly dropped
- Producing original content every month

If a tool or agency says it makes all of that easy, ask exactly what it does.

## Your first weekend

Saturday morning: Search Console and index checks. Saturday afternoon: five titles. Sunday morning: your best service page. Sunday afternoon: internal links and your Google Business Profile. Then check Search Console once a week and pick one improvement each time.

New to the whole topic? Start with [what search engine optimization is](/blog/search-engine-optimization). Would you rather have someone tell you which wins matter most for your site? [Ask me](/contact).`,
    faqs: [
      { q: 'Is SEO easy to learn?', a: 'The basics are. Most people can learn titles, page structure, internal links, and Search Console in a few weekends. Competitive rankings, link earning, and technical problems take much longer.' },
      { q: 'What is the easiest way to improve SEO?', a: 'Improve pages that already get impressions in Google Search Console. A clearer title, a direct answer, missing details, and a few internal links are quick changes to pages Google already knows.' },
      { q: 'Can I do SEO without technical skills?', a: 'Yes. Titles, content, internal links, reviews, and your Google Business Profile need no code. You may need a developer for speed, redirects, or indexing problems.' },
      { q: 'How many hours a week does SEO take?', a: 'For a small site, two to four focused hours a week is a realistic start. Being consistent matters more than doing a lot in one month and then stopping.' },
      { q: 'Are easy SEO tools worth paying for?', a: 'Not at the start. Google Search Console and a Google Business Profile are free and cover the first months. Pay for a tool when you need competitor data or regular tracking.' },
    ],
  },
  {
    ...base,
    slug: 'low-hanging-fruit-seo',
    title: 'Low-Hanging Fruit SEO: How to Find and Win Easy Rankings',
    teaser: 'Low-hanging fruit SEO means improving pages that almost rank. How to find those keywords in Search Console, score them, and fix each page in the right order.',
    category: 'SEO',
    readTime: '5 min read',
    content: `Low-hanging fruit in SEO means keywords where a small amount of work can bring a quick gain. Usually these are searches where your page already sits around positions 5 to 20. Google has already decided the page is relevant. Your job is to make it the better answer.

This is the first thing I'd look at on any site that has been live for more than a few months, because you're improving something that exists instead of starting from zero.

## The four types of low-hanging fruit

| Type | What it looks like | Usual fix |
| Nearly there | Position 5 to 20 with steady impressions | Better content, internal links |
| Seen but not clicked | Good position, low click rate | Title, description, or a clearer match |
| Fading | Clicks down compared with last year | Update facts, compare with new competitors |
| Unanswered | Impressions for a question your page barely covers | Add a section that answers it |

## How to find low-hanging fruit keywords

1. Open Google Search Console and go to **Performance**, then **Search results**.
2. Set the date range to the last three months.
3. Turn on clicks, impressions, average click rate, and average position.
4. Filter for position **smaller than 21**, then sort by impressions.
5. Ignore anything already in the top three, and your own brand name.
6. Click a query, then open the **Pages** tab to see which page appears for it.
7. Export the list.

Remember that position is an average across people, places, and devices. A position of 9 can mean ninth for everyone, or third for some and fifteenth for others. Check the country and device filters before you decide.

## How to choose which to fix first

Don't sort by volume alone. Score each keyword from 1 to 3 on these questions and add the scores:

| Question | 1 point | 3 points |
| Would this search bring a customer? | Unlikely | Very likely |
| How close is the page? | Position 16 to 20 | Position 4 to 8 |
| How big is the gap in quality? | Large rebuild | Small edit |
| Can we rank for this type of result? | Results are all giants or a different page type | Similar sites already rank |

Start with the highest totals. A keyword with 40 searches a month that brings enquiries beats one with 4,000 that doesn't.

## How to fix each page

### Step 1: Look at the results

Search the keyword and open the top three pages. Note what type of page they are, what they answer that you don't, and what none of them do well. That last point is your opportunity.

### Step 2: Check you have one page for it

If two of your pages swap places for the same query, they may be competing. Merge them and redirect the weaker one, or make each one clearly about a different need.

### Step 3: Rewrite the title and opening

Say what the page is about in the words people search. Then answer the main question in the first paragraph.

### Step 4: Fill the real gaps

Add what a reader still needs: a price range, a comparison table, steps, a photo, an example, or a common mistake. Adding words only to make the page longer doesn't help.

### Step 5: Add internal links

Find three to five related pages on your site and link to this one with descriptive text. It's quick, free, and often forgotten.

### Step 6: Ask for a recrawl and wait

Use URL Inspection to request indexing after a real update. Write down the date and what you changed. Compare the same number of days before and after, about four weeks later.

## An example

Say a page about "kitchen fitting costs" sits at position 11 with 900 impressions a month. These numbers are only an illustration. The top results all show price tables, and yours says "contact us for a quote". The low-hanging fruit isn't more keywords. It's a table with typical ranges, what changes the price, and what isn't included.

## Mistakes to avoid

- **Changing pages that already rank well.** If it's in the top three, be careful.
- **Changing everything at once.** You won't know what worked.
- **Judging after two days.** Rankings move around after an edit.
- **Forcing in the keyword.** If the page doesn't match what people want, more mentions won't fix it.
- **Never building new pages.** This method runs out. Use it alongside new content, not instead of it.

## Make it a monthly habit

Once a month, export the list, pick five pages, improve them, and record the result. A simple [rank tracker template](/blog/rank-tracker-template) is enough to manage it. If you'd like me to find the easiest wins on your site, see [SEO consulting](/services/seo-consulting).`,
    faqs: [
      { q: 'What is low-hanging fruit in SEO?', a: 'Low-hanging fruit in SEO is a keyword or page where a small improvement can bring a quick gain, usually a page already ranking around positions 5 to 20.' },
      { q: 'How do I find low-hanging fruit keywords for free?', a: 'In Google Search Console, open Performance, choose the last three months, filter for positions below 21, and sort by impressions. Leave out your brand name and anything already in the top three.' },
      { q: 'How long do low-hanging fruit improvements take to work?', a: 'Often a few weeks after Google recrawls the page, though it varies. Compare equal time periods before and after, and wait about four weeks before judging.' },
      { q: 'Is low-hanging fruit the same as low-difficulty keywords?', a: 'No. Low difficulty is a tool’s estimate for any site. Low-hanging fruit is about your site: a search where you already have a relevant page and some visibility.' },
      { q: 'How many pages should I improve at once?', a: 'About five a month is manageable for a small team. It gives you enough to learn from while still letting you see which changes made a difference.' },
    ],
  },
  {
    ...base,
    slug: 'seo-hacks',
    title: '7 SEO Hacks That Take 10 Minutes (and 5 to Never Try)',
    teaser: 'Quick SEO hacks that are safe, free, and useful: a 10-minute page refresh, internal link searches, question mining, and more. Plus the tricks that get sites in trouble.',
    category: 'SEO',
    readTime: '4 min read',
    content: `The most useful SEO hack is a 10-minute refresh of a page that already gets impressions: rewrite the title to match the search, answer the question in the first two sentences, and add three internal links. It won't beat a much stronger competitor, but it fixes the most common reasons a decent page is overlooked.

A good hack is a shortcut to doing the right thing. A bad one tries to fool Google. Here are seven of the first kind, and five of the second.

## 1. The 10-minute page refresh

1. **Minutes 0 to 2:** In Search Console, open the page and note the query with the most impressions.
2. **Minutes 2 to 4:** Search that query and look at the top three titles.
3. **Minutes 4 to 6:** Rewrite your title so it clearly matches the search and says what's different about your page.
4. **Minutes 6 to 8:** Answer the query in the first two sentences.
5. **Minutes 8 to 10:** Add links to it from three related pages.

Then write down the date so you can check the result in a month.

## 2. Find internal links with one search

Search Google for **site:yourdomain.com "your topic"**. The results are pages on your site that mention the topic. Add a link from each to your main page about it. This also shows you pages that may be competing with each other.

## 3. Let customers write your headings

Open your last 20 customer emails, chats, or call notes and copy the exact questions. Those are better headings than anything a tool suggests, because they come from people who are ready to buy.

## 4. Find question searches in Search Console

In the Performance report, add a query filter, choose **Custom (regex)**, and paste this:

**^(who|what|when|where|why|how|can|does|is|should)**

You'll see every question your site already appears for. Answer the ones your pages only touch on.

## 5. Turn one table into your best section

If people are comparing options, prices, sizes, or steps, put it in a table. It's faster to read, and it forces you to be specific.

## 6. Refresh the facts, not only the date

Pick a page with old numbers, screenshots, or product names and correct them. Then update the date. Changing the date without changing the content is misleading, and it doesn't make the page any better.

## 7. Use your best page to help your weakest

Find the page with the most links or traffic. If it makes sense for readers, add one link from it to an important page that gets little attention.

## Which hack should you use first?

| Your problem | Start with |
| Impressions but few clicks | Hack 1 |
| Good content nobody finds | Hacks 2 and 7 |
| No idea what to write | Hacks 3 and 4 |
| Page feels long and vague | Hack 5 |
| Traffic slowly falling | Hack 6 |

## 5 SEO hacks to avoid

- **Buying links in bulk.** Links bought to pass ranking credit are link spam under Google's policies.
- **Publishing hundreds of AI pages.** Google calls this scaled content abuse when the pages exist mainly to rank and add little value.
- **Hidden text.** Text for search engines that visitors can't see is a spam violation.
- **Copied city pages.** Swapping the town name on the same page creates doorway pages, not local relevance.
- **Fake reviews.** They break platform rules, and in the US the FTC can seek civil penalties for them.

## Do SEO hacks really work?

They work when the page is already close and something small is in the way. They don't replace a good offer, useful content, or a reputation. When you run out of quick wins, move on to a full set of [SEO tactics](/blog/seo-tactics) or a longer [SEO playbook](/blog/seo-playbook).`,
    faqs: [
      { q: 'What is the best SEO hack?', a: 'Refreshing a page that already gets impressions. Match the title to the main search, answer it in the first two sentences, and add three internal links. It takes about ten minutes.' },
      { q: 'Are SEO hacks safe?', a: 'Hacks that improve a page for readers are safe. Tricks such as bulk link buying, hidden text, copied city pages, and mass AI pages break Google’s spam policies.' },
      { q: 'How fast do SEO hacks work?', a: 'You may see movement within days or weeks of Google recrawling the page. Wait about a month before deciding whether a change worked.' },
      { q: 'What does the site: search do?', a: 'It limits Google results to one website. Searching site:yourdomain.com with a phrase in quotes helps you find pages that mention a topic, so you can link them together.' },
    ],
  },
  {
    ...base,
    slug: 'seo-tactics',
    title: '15 SEO Tactics That Still Work (and When to Use Each One)',
    teaser: 'Fifteen SEO tactics grouped by goal: get found, get clicked, get trusted, and get cited by AI. With effort, impact, and the right moment for each.',
    category: 'SEO',
    readTime: '5 min read',
    content: `An SEO tactic is a specific action that helps you rank or win more from your rankings, such as merging two competing pages or earning a link with original data. A strategy is the plan that decides which tactics matter to your business. Tactics without a strategy keep you busy. They don't always bring customers.

So this list is grouped by the problem each tactic solves. Find your problem, then pick two or three.

## Which SEO tactics should you use?

| Your situation | Best tactics to start with |
| New site, no traffic | 1, 2, 5, 11 |
| Traffic but few enquiries | 2, 6, 9 |
| Stuck on page two | 3, 4, 7, 12 |
| Losing clicks to AI answers | 8, 13, 14, 15 |
| Local business | 2, 10, 11 |

## Tactics that get you found

### 1. Fix indexing before content

Check your key pages in Search Console's Page indexing report. Remove accidental noindex tags, fix broken links, and make sure every important page is linked from somewhere visitors can reach.

### 2. Build pages for buyers first

Start with searches that show someone wants to buy: service plus industry, service plus location, alternatives, comparisons, and pricing. These pages are often shorter and easier to rank than broad guides. More on this in [ranking without backlinks](/blog/rank-for-competitive-keywords-without-backlinks).

### 3. Merge pages that compete

If two articles answer the same question, combine the best parts into one and redirect the other. You keep one stronger page instead of two average ones.

### 4. Build topic clusters around a real offer

Write one main page for your service and a few supporting articles that answer the questions people ask before buying it. Link them together. Stop when the questions run out. You don't need fifty.

### 5. Use a simple site structure

Visitors should reach any important page in a few clicks. Group similar pages, use clear menus, and add breadcrumb links on larger sites.

## Tactics that get you clicked

### 6. Write titles that make a specific promise

Match the search and then add a reason to choose you: a number, a timeframe, a type of customer, or a price. Never promise what the page doesn't deliver.

### 7. Improve pages in positions 5 to 20

These need the least work for the most gain. Here's the full [low-hanging fruit method](/blog/low-hanging-fruit-seo).

### 8. Use original images and video

A real photo, a screenshot, a diagram, or a short video explains things that text can't, and it can appear in image and video results. Use descriptive file names and alt text that says what's in the picture.

### 9. Make the next step obvious

Rankings are wasted if visitors don't know what to do. Put one clear action near the top, repeat it at the end, and make it work with one thumb on a phone.

## Tactics that get you trusted

### 10. Collect reviews every week

A steady flow of honest, detailed reviews helps local visibility and helps people choose. Reply to them, and use the words customers use on your pages.

### 11. Earn links from people you already know

Suppliers, partners, trade bodies, local groups, clients, and event organisers often have a page where you belong. Ask for these before you email strangers.

### 12. Publish something worth quoting

Original data, a useful calculator, a template, or an honest price guide gives other sites a reason to link. It takes more effort than a normal article, but it can earn links for years.

## Tactics that help with AI search

### 13. Answer first, then explain

Put a complete answer directly below the heading, then add detail. Keep each section understandable by itself.

### 14. Add what only you know

Google's guidance on its AI features asks for content that isn't generic: a clear point of view and first-hand experience. Add your prices, process, photos, results you can prove, and mistakes you've seen.

### 15. Be described the same way everywhere

Use the same name, services, and location on your website, profiles, directories, and interviews. When sources agree on who you are, AI tools have less to get wrong. See [how to rank in ChatGPT](/blog/how-to-rank-in-chatgpt).

## Effort and speed compared

| Tactic | Effort | Typical speed |
| Fix indexing | Low to medium | Days to weeks |
| Rewrite titles | Low | Weeks |
| Improve pages at 5 to 20 | Medium | Weeks |
| Merge competing pages | Medium | Weeks to months |
| New buyer pages | Medium | Months |
| Links from partners | Medium | Months |
| Original data or tools | High | Months, but lasting |

These are rough guides. Your site's history and competition change them.

## Tactics that no longer work

Exact-match keywords repeated everywhere, mass directory links, article spinning, and one page for every tiny keyword variation all belong in the past. Some of them can now get a site penalised.

## Turn tactics into a plan

Pick one tactic to fix a blocker, one to improve what you have, and one to build something new. Give each an owner and a date. Review them after 90 days. The [SEO playbook](/blog/seo-playbook) shows how to put this together, or I can do it with you through [SEO consulting](/services/seo-consulting).`,
    faqs: [
      { q: 'What are SEO tactics?', a: 'SEO tactics are specific actions that improve your visibility in search, such as fixing indexing, improving pages that nearly rank, earning relevant links, or answering questions directly.' },
      { q: 'What is the difference between SEO strategy and tactics?', a: 'Strategy decides which customers and searches matter and why. Tactics are the individual jobs that get you there. Choose the strategy first, then two or three tactics that fit it.' },
      { q: 'Which SEO tactic works fastest?', a: 'Fixing a page that is blocked from indexing, or improving a page already in positions 5 to 20. Both work on pages you already have.' },
      { q: 'What SEO tactics help with AI Overviews?', a: 'Direct answers under clear headings, original information, and consistent details about your business. Google says no special files or markup are needed.' },
      { q: 'How many SEO tactics should I use at once?', a: 'Two or three. One that removes a blocker, one that improves existing pages, and one that builds something new is enough for most small teams.' },
    ],
  },
  {
    ...base,
    slug: 'seo-playbook',
    title: 'The 2027 SEO Playbook: An 80/20 Plan for Small Teams',
    teaser: 'A practical SEO playbook for 2027: the 20% of work that matters most, a quarter-by-quarter plan, who does what, and how to win in Google and AI search.',
    category: 'SEO',
    readTime: '5 min read',
    content: `An SEO playbook is a written plan that says what you'll do, in what order, who does it, and how you'll know it worked. For 2027, the plan I recommend for small teams is simple. Protect the pages that make money, fill the gaps buyers care about, publish things only you can say, and be mentioned in places your customers trust.

It follows the 80/20 idea, or Pareto principle: a small share of the work usually brings most of the result. The exact split won't be 80 and 20, but the pattern is easy to check. Open Search Console, sort your pages by clicks, and see how few pages bring most of them.

## What changed before 2027

- **AI answers are now part of normal search.** At I/O in May 2026, Google said AI Mode had passed one billion monthly users and connected it more closely with AI Overviews. More on this in [Google search changes](/blog/google-search-changes).
- **Generic content is worth less.** If an AI can answer from general knowledge, there's little reason to visit your page.
- **Third-party opinions count for more.** Buyers and AI tools check reviews, videos, forums, and lists as well as your site.
- **The foundations are the same.** Google says its AI features run on its core ranking and quality systems.

## The 20% that matters most

| Focus | Why it matters | What "done" looks like |
| Money pages | They turn searches into sales | One strong page for each service, product, or audience |
| Technical access | Nothing ranks if it can't be crawled and indexed | Every key page indexed, fast enough, and linked |
| Original content | It's hard to copy and worth citing | At least one page a month with your own data, experience, or examples |
| Trust outside your site | It supports rankings, AI mentions, and buying decisions | New reviews every month, plus relevant links and mentions |

If a task doesn't support one of these four, it can wait.

## The quarter-by-quarter plan

### Quarter 1: Fix and measure

1. List your 10 most valuable pages and the enquiries each brings.
2. Check they're indexed, load well on a phone, and have a clear title and next step.
3. Set up tracking for forms, calls, and bookings.
4. Merge or remove pages that compete or help nobody.
5. Improve five pages using the [low-hanging fruit method](/blog/low-hanging-fruit-seo).

### Quarter 2: Cover what buyers search

1. List every service, industry, location, and problem you genuinely serve.
2. Build a page for each one with real demand and something specific to say.
3. Add pricing, comparison, and "who it's for" content. These are the questions people ask before contacting you.
4. Link related pages together.

### Quarter 3: Become worth citing

1. Publish one original asset: a small survey, a price guide, a template, or a teardown.
2. Share it with partners, newsletters, and journalists in your field.
3. [Appear on podcasts](/blog/how-to-get-on-podcasts-as-a-guest) your customers listen to.
4. Ask for reviews that mention the problem, the service, and the result.

### Quarter 4: Cut and double down

1. Compare pages by enquiries, not only traffic.
2. Update the winners and extend them into related topics.
3. Stop publishing the formats that brought nothing.
4. Plan next year from evidence.

## Who does what

| Role | Weekly job | Can it be automated? |
| Owner or expert | Supply opinions, examples, and answers | No |
| Writer or marketer | Turn those into pages and updates | Partly: outlines and edits |
| Developer | Fix templates, speed, and tracking | Partly: monitoring |
| Whoever owns SEO | Set priorities, check results | Partly: reports and alerts |

One person can hold several roles. The first row is the one most teams skip, and it's the one that makes content original. For the automatable parts, see [automated SEO software](/blog/automated-seo-software).

## How to choose what to publish

Before any new page, ask:

1. Who searches this, and could they become a customer?
2. What will this page say that the top results don't?
3. Do we already have a page for it?
4. What should the reader do next?

If you can't answer the second question, don't publish yet.

## What strong SEO looks like

Strong SEO isn't a high score in a tool. It means people find you for searches that matter, find you when they search your name, and hear about you from others. Your traffic doesn't depend on one page, and an algorithm update is worrying but not fatal.

## What to measure

- **Monthly:** enquiries and sales from organic search, non-brand clicks, new reviews, and new referring sites
- **Quarterly:** how many key pages are in the top three and top ten, and how often AI tools mention you for your main questions
- **Ignore:** daily position changes and total keywords ranked

## Common playbook mistakes

- Starting with a content calendar before fixing money pages
- Copying a larger competitor's plan with a tenth of their authority
- Making a page for every variation of an AI question. Google warns that this can count as scaled content abuse
- Changing direction every month

If you'd like this playbook filled in for your business, that is what my [SEO consulting](/services/seo-consulting) starts with.`,
    faqs: [
      { q: 'What is an SEO playbook?', a: 'An SEO playbook is a written plan of what to do, in what order, who does it, and how success is measured. It keeps a team focused instead of reacting to every new tip.' },
      { q: 'What is Pareto SEO?', a: 'Pareto SEO applies the 80/20 rule to search: focus on the small share of pages and tasks that bring most of the results, usually money pages, technical access, original content, and trust.' },
      { q: 'What should an SEO strategy for 2027 include?', a: 'Strong pages for buyers, clean indexing, original content that AI can’t produce by itself, and reviews, links, and mentions on sites your customers trust.' },
      { q: 'How much content should a small business publish?', a: 'As much as you can make genuinely useful. One original page a month plus regular updates to existing pages usually beats a dozen generic posts.' },
      { q: 'How often should an SEO plan be reviewed?', a: 'Check progress monthly and adjust the plan every quarter. Changing direction more often makes it hard to learn what worked.' },
    ],
  },
  {
    ...base,
    slug: 'google-search-changes',
    title: 'Google Search Changes: What I/O 2026 Means for Your Business',
    teaser: 'The biggest Google Search changes explained simply: AI Mode, the new search box, agents, and shopping. What is live, what is US-only, and what to do about it.',
    category: 'AI search',
    readTime: '5 min read',
    content: `The biggest recent Google Search changes were announced at Google I/O on 19 May 2026: a new search box that accepts images, files, and videos, AI Overviews that lead straight into AI Mode, and AI agents that can watch for information or help complete tasks. For most businesses, the message is the same. Fewer people will need a click for simple facts, and more will arrive after comparing options with AI.

Here's what changed, what's still limited, and what I'd do about it.

## The main Google Search changes at a glance

| Change | What it does | Status reported at launch |
| New search box | Expands for long questions and accepts text, images, files, videos, and Chrome tabs | Announced as rolling out |
| AI Overviews into AI Mode | People can ask follow-up questions without starting again | Live |
| Gemini 3.5 Flash in AI Mode | A newer default model | Live from 19 May 2026 |
| Personal Intelligence | Can use connected Google apps for personal answers | Expanded to nearly 200 countries |
| Information agents | Track a topic in the background and report back | US first, for paid AI subscribers |
| Agentic booking and shopping | Helps book local services and manage a cart | US first |

Sources: [9to5Google on the search box](https://9to5google.com/2026/05/19/google-gets-intelligent-search-box-redesign/), [Engadget's I/O summary](https://www.engadget.com/2176896/everything-google-announced-io-2026-gemini-omni-spark), and [PPC Land on the SEO impact](https://ppc.land/google-i-o-2026-the-search-changes-seos-did-not-expect/). Rollouts move quickly, so check what's available in your country.

## What this means for businesses

### 1. Searches get longer and more specific

People no longer need to squeeze a need into three words. "Accountant" becomes "accountant for a small Shopify store in Leeds that also sells in the EU". Pages that say exactly who they help, and how, have more to match.

### 2. Simple questions bring fewer visits

If your traffic depends on basic definitions, expect less of it. Put your effort into content that needs your experience: costs, comparisons, examples, tools, and opinions.

### 3. One question becomes many searches

AI Mode breaks a question into several smaller searches and combines the results. You don't need a page for each one. Google warns that making pages for every variation to influence AI answers can break its scaled content abuse policy. I cover this in [query fan-out](/blog/query-fan-out).

### 4. Some visits will come from people who are nearly ready

If someone has already compared options with an AI, your page needs to confirm details quickly: price, availability, service area, proof, and how to start.

### 5. Your business details have to be right

If an agent helps someone book or buy, wrong hours, prices, or stock lose the customer. Keep your Google Business Profile, product feed, and website in agreement.

## What hasn't changed

Google says there are no extra technical requirements to appear in AI Overviews or AI Mode. Your page needs to be indexed and eligible to show a snippet. In its [guide to AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), Google also says that files such as llms.txt aren't needed and that Search ignores them.

So be careful with anyone selling a secret AI file or special markup.

## You can now measure some of it

In June 2026, Google introduced generative AI performance reports in Search Console, and [in December it added more detail](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights), including clicks and click rate. If you see the report in your account, note your starting numbers now so you can compare later.

## What to do this month

1. **Check your exposure.** In Search Console, list the pages that lost clicks but kept impressions. Those may be losing visits to answers on the results page.
2. **Sort them.** Keep and improve pages that lead to customers. Don't rush to save a definition page that never did.
3. **Add original detail to your top five pages.** Prices, process, photos, limits, and real examples.
4. **Answer longer questions.** Use the exact wording from sales calls and emails.
5. **Correct your facts everywhere.** Hours, services, locations, and prices.
6. **Get mentioned elsewhere.** Reviews, podcasts, trade press, and partner sites all help people and AI tools check you.

## What not to do

- Don't block Google from your site in a panic. You would lose normal search visits too.
- Don't publish hundreds of question pages.
- Don't stop tracking enquiries because traffic is changing. They matter more now.

If you want to know how your business shows up in AI answers today, that's what my [GEO consulting](/services/geo-consulting) covers.`,
    faqs: [
      { q: 'What are the latest changes to Google Search?', a: 'At I/O in May 2026, Google announced a search box that accepts images, files, and videos, a smoother move from AI Overviews to AI Mode, and AI agents that track topics or help with bookings and shopping, starting in the US.' },
      { q: 'Will AI Mode replace normal Google results?', a: 'Google still shows links to websites, and its AI answers are built from its search index. More simple questions are answered without a click, so pages with original, specific information matter more.' },
      { q: 'Do I need an llms.txt file for Google?', a: 'No. Google says Search ignores llms.txt and similar files, so having one neither helps nor hurts your visibility in Google.' },
      { q: 'How do I see traffic from Google’s AI features?', a: 'Google added generative AI performance reports to Search Console in 2026. Check whether the report is in your account and record a baseline.' },
      { q: 'How should a small business respond to Google’s AI changes?', a: 'Improve the pages that bring customers, add details only you can provide, keep your business information correct everywhere, and earn reviews and mentions.' },
    ],
  },
  {
    ...base,
    slug: 'rank-for-competitive-keywords-without-backlinks',
    title: 'How to Rank for Competitive Keywords Without Backlinks',
    teaser: 'You can’t out-link big brands, but you can out-focus them. How to split hard keywords into winnable ones, build short buyer pages, and know when links are needed.',
    category: 'SEO',
    readTime: '5 min read',
    content: `You can rank for competitive topics without building backlinks by targeting narrower, buyer-focused versions of the keyword, making a page that fits that need exactly, and supporting it with internal links. For the broad keyword itself, such as "CRM software" or "personal injury lawyer", you'll usually need authority too.

So the honest answer is: change which keyword you fight for. Here's how.

## Why big sites can be beaten on small searches

A large site has a general page trying to serve everyone. Someone searching "CRM for letting agents" has a specific need, and the general page only half answers it. If your page is about letting agents, with their workflow, their integrations, and their questions, you can be the better result even with less authority.

You need three things to be true:

1. The search has clear, specific intent.
2. The current results don't fully meet it.
3. You can honestly meet it better.

## Step 1: Break the keyword into smaller ones

Take the broad keyword and add a detail that changes what the person needs:

| Add a... | Example |
| Industry | seo for roofers |
| Location | wedding photographer in Bath |
| Problem | accounting software that handles two currencies |
| Alternative | cheaper alternative to a named tool |
| Integration | booking system that works with Xero |
| Price or size | payroll for 5 employees |
| Urgency | same day laptop repair |

Many tools show these with 0 to 50 searches a month. Don't dismiss them. Tools underestimate rare searches, one page can match many of them, and one customer may be worth more than a thousand readers.

## Step 2: Check the results by eye

A difficulty score mostly reflects links. It can't tell you whether the results are any good. Search the phrase and look for signs of an opening:

- Forum threads or social posts ranking near the top
- Pages that are about something broader
- Old pages with outdated details
- Titles that don't mention the specific need
- Small sites like yours on page one

If the whole first page is strong, specific, and recent, choose another phrase.

## Step 3: Build a short page that does one job

These pages don't need 3,000 words. They need to match and convince. A structure that works:

1. **Heading:** the search phrase in natural words
2. **First lines:** what you offer, who for, and the main benefit
3. **Action:** a button or number near the top
4. **Fit:** the details that matter to this audience
5. **Proof:** reviews, examples, photos, or credentials you can back up
6. **Practical facts:** price or pricing method, timing, area, and what's included
7. **Questions:** three to five real objections, answered
8. **Action again**

Some of these pages are done in 400 to 700 words. Length should follow the decision the buyer has to make.

## Step 4: Make each page genuinely different

This is where the method goes wrong. If you copy one page fifty times and change the industry name, you've made doorway pages, which Google treats as spam. My rule is that at least half of the page should make no sense if you swapped in another industry. If you can't write that much, you don't know that audience well enough for a page yet.

## Step 5: Use the authority you already have

- Link to the page from your homepage, main service page, or a popular article
- Use descriptive link text
- Link sideways between closely related pages
- Give it a place in a menu or list, so it isn't stranded

Internal links are links too, and you fully control them.

## Step 6: Work up to the harder keyword

As narrow pages start to rank and bring customers, your site builds relevance around the topic. Link them all to your main page. Over time that page has a better chance at the broad keyword, and the work has paid for itself along the way.

## When you do need backlinks

- The first page is full of strong, well-matched pages with many linking sites
- Your page is clearly as good or better, and has been stuck for months
- You're in a high-trust field such as health, law, or money
- You want the broad keyword, not the narrow ones

Then earn them: original data, partners, trade press, [podcast appearances](/blog/how-to-get-on-podcasts-as-a-guest), and useful tools. My [link building service](/services/link-building) explains how I approach it.

## A simple plan for next month

1. List ten narrow searches your best customers might use.
2. Check the results for each and keep the four with the clearest opening.
3. Write one page a week.
4. Add three internal links to each.
5. Track enquiries as well as position after 90 days.

This works well next to [low-hanging fruit SEO](/blog/low-hanging-fruit-seo), which improves the pages you already have.`,
    faqs: [
      { q: 'Can you rank on Google without backlinks?', a: 'Yes, for many specific, lower-competition searches. A page that matches the need exactly and has good internal links can beat general pages from bigger sites. Broad competitive keywords usually need links too.' },
      { q: 'How do you rank for competitive keywords with a new website?', a: 'Start with narrower versions that include an industry, place, problem, or price. Build a specific page for each, link them to a main page, and work up to the broad keyword.' },
      { q: 'Are zero-volume keywords worth targeting?', a: 'Often, if the search clearly comes from a buyer. Keyword tools underestimate rare searches, and one page usually matches many similar phrases.' },
      { q: 'How long should a landing page be to rank?', a: 'As long as the buyer needs to decide. Some narrow service pages do the job in 400 to 700 words, while complex purchases need more.' },
      { q: 'Do internal links help rankings?', a: 'Yes. They help Google find pages and understand how they relate, and they pass authority from strong pages to newer ones.' },
    ],
  },
]
