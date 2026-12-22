import type { FullPost } from '../posts'

// Authority and content cluster. Topic ideas came from a competitor's top-pages export (22 Dec 2026); every article is written from scratch.
// US volumes from that export: how to make chatgpt sound more human 600, podcast guests 500, rank tracker template 500, seo newsletters 500,
// seo press releases 350, customer reviews for seo 150. Written as advice, not case studies: never add invented results or clients.
// Checked 22 Dec 2026: Google spam policies (press-release links), FTC reviews rule Q&A, num=100 removal (Sept 2025).
// The template linked in rank-tracker-template lives at public/downloads/rank-tracker-template.csv.

const base = { author: 'Usman Khizar', date: '2026-12-22' }

export const authorityPosts: FullPost[] = [
  {
    ...base,
    slug: 'humanize-chatgpt-content',
    title: 'How to Make ChatGPT Sound More Human (Prompts and Editing Steps)',
    teaser: 'Make ChatGPT sound more human with better inputs, a voice prompt you can copy, and a 7-step edit. Why "humanizer" tools miss the point, with before and after examples.',
    category: 'Copywriting',
    readTime: '6 min read',
    content: `To make ChatGPT sound more human, give it real material before it writes: samples of your own writing, your actual opinions, and specific facts. Then edit the draft by cutting filler, varying sentence length, and adding details only you know. A prompt that just says "sound human" does very little, because the problem usually isn't the tone. It's that the text has nothing specific to say.

## Why ChatGPT writing sounds like AI

Language models predict likely words. Without direction, you get the most average version of a text. You'll recognise the signs:

- Openings that restate the question, such as "In today's fast-paced world"
- Everything in groups of three
- Every paragraph the same length
- Praise words with no evidence, like "seamless", "robust", and "game-changing"
- Balanced views on everything and a clear opinion on nothing
- Neat summaries that repeat what was just said
- No names, prices, dates, or mistakes

People write differently. They pick a side, skip obvious things, and remember odd details.

## Step 1: Give it your material first

Before asking for a draft, paste in:

1. Two or three things you wrote yourself, such as emails or posts
2. Your view on the topic, even as rough notes
3. Facts: numbers, names, examples, and what went wrong
4. Who it's for and what they already know

Voice notes work well. Talk about the topic for five minutes, transcribe it, and ask ChatGPT to organise it instead of inventing it.

## Step 2: Use a prompt that sets limits

Copy this and fill in the gaps:

**Write a [type of text] for [reader]. Use only the facts and opinions in my notes. Match the voice in my samples: sentence length, vocabulary, and how direct I am. Start with the main point. Use plain words and contractions. Vary the length of sentences and paragraphs. Don't use these: "in today's world", "delve", "unlock", "seamless", "game-changer", "it's not just X, it's Y". No summary at the end. If a fact is missing, write [NEED FACT] instead of guessing.**

The last instruction is the most useful. It shows you where the draft is thin, and it stops made-up details getting through.

## Step 3: Ask for questions before the draft

Try this: **"Before you write, ask me the five questions whose answers would make this impossible for a competitor to copy."** Answer them roughly. Your answers are the human part.

## Step 4: Edit with this 7-step pass

1. **Cut the first paragraph.** The real start is often the second.
2. **Delete the summary** unless the text is long.
3. **Swap praise for proof.** Replace "excellent service" with what actually happens.
4. **Add one thing only you know.** A price, a story, a client question, or a mistake.
5. **Break the rhythm.** Make one sentence very short. Let another run.
6. **Take a position.** Say what you'd do and what you wouldn't.
7. **Read it aloud.** If you wouldn't say it to a customer, rewrite it.

## Before and after

**Before:** "In today's competitive landscape, having a professional website is essential for businesses of all sizes. A well-designed website can help you build credibility, attract customers, and drive growth."

**After:** "Most people check your website before they call you. If it still shows your 2021 prices, or the phone number is hard to find, some of them won't call."

The second version is shorter and says something. It makes a claim you can picture.

## Useful prompts to fix a draft

| Problem | Prompt |
| Too formal | Rewrite this as if I'm explaining it to a customer over coffee. Keep every fact. |
| Too vague | List every claim here that has no example or number. Don't rewrite yet. |
| Too long | Cut 40% without losing a fact. Remove anything the reader already knows. |
| No opinion | What is this text avoiding saying? Give me three direct versions. |
| Repetitive | Mark sentences that repeat an earlier point. |

## Do AI humanizer tools work?

They mostly swap words and shuffle sentences so that detection software gives a different score. They can't add experience, and they sometimes change the meaning or add errors. AI detectors are also unreliable, and they can wrongly flag text a person wrote. I wouldn't optimise for a detector. Write for the person reading.

If you're a student or work somewhere with rules about AI, follow the rules and say when you used it. Disguising it is a different problem from writing well.

## Does Google penalise ChatGPT content?

Google doesn't ban content because AI helped write it. Its spam policies target content made at scale mainly to rank, with little value for users, however it was produced. So the risk isn't using ChatGPT. The risk is publishing pages that add nothing.

That's another reason to add real experience. It makes the text sound human, and it gives search engines and AI tools a reason to choose it. See [how to rank in ChatGPT](/blog/how-to-rank-in-chatgpt).

## A quick test before you publish

Cover up your name and logo. Could a competitor publish the same text unchanged? If so, it isn't finished. Add the parts only you could have written.

Do you produce a lot of content? A [content engineer](/blog/content-engineer) can build this into a repeatable process, with your facts and checks included.`,
    faqs: [
      { q: 'How do I make ChatGPT sound more human?', a: 'Give it samples of your writing, your real opinions, and specific facts. Ban common filler phrases, tell it to flag missing facts, then edit: cut the intro, vary sentence length, and add details only you know.' },
      { q: 'What is the best prompt to humanize ChatGPT text?', a: 'One that includes your own material. Ask it to match your writing samples, use only your notes, start with the main point, avoid listed clichés, and mark gaps with [NEED FACT] instead of guessing.' },
      { q: 'Do AI humanizer tools work?', a: 'They change wording to affect detector scores, but they can’t add experience or accuracy and may introduce mistakes. Editing with real details gives better writing.' },
      { q: 'Can Google detect and penalise ChatGPT content?', a: 'Google’s policies focus on low-value content made at scale to manipulate rankings, not on whether AI was used. Useful, accurate, original pages can rank even if AI helped.' },
      { q: 'What words make writing sound like AI?', a: 'Common ones are delve, unlock, seamless, robust, game-changer, and "in today’s world". One of them isn’t proof of anything. The pattern of vague claims is what gives it away.' },
    ],
  },
  {
    ...base,
    slug: 'press-releases-for-seo',
    title: 'SEO Press Releases: How to Use Them for Search and AI Visibility',
    teaser: 'Press releases don’t boost rankings through their links. What they can do for SEO and AI visibility, when to send one, and a template that gets picked up.',
    category: 'SEO',
    readTime: '5 min read',
    content: `SEO press releases work when real news leads to real coverage. The links inside a distributed release aren't a ranking shortcut: Google's spam policies name keyword-rich links in press releases as an example of link spam. The value comes from journalists who write their own stories, from people searching your brand, and from clear facts about your business appearing on other sites.

## What a press release can and can't do for SEO

| Can help with | Won't do |
| Getting journalists to cover your news and link by choice | Pass ranking value through dozens of copied releases |
| Putting correct facts about you on other websites | Replace links earned through good content |
| Branded searches after coverage | Rank you for a commercial keyword by itself |
| Giving AI tools more sources that describe you consistently | Guarantee a mention in ChatGPT or AI Overviews |

## Are press release links bad for SEO?

A normal link to your website in a press release is fine. The problem is links with optimised anchor text, such as "best cheap accountant London", placed in releases that are then distributed across many sites. Google lists that under [link spam](https://developers.google.com/search/docs/essentials/spam-policies).

Three safe rules:

1. Link your brand name or a plain web address, not a keyword.
2. Use one or two links that help the reader, such as the report or product you're announcing.
3. If you pay for placement, the link should be marked as sponsored or nofollow. Most wire services already do this.

## Do press releases help with LLMs and AI search?

They can help indirectly. AI tools with web search read pages they can find, and they compare sources. If several trusted sites say the same thing about who you are, what you launched, and where you operate, there's less for a model to get wrong.

But a release copied word for word to 200 low-quality sites is still one source, and it's you talking about yourself. One independent article is worth far more. I'd treat releases as a way to publish clean facts and start conversations with journalists, not as an AI ranking trick.

## When is something worth a press release?

Ask whether someone who doesn't know you would care. Good reasons:

- Original data or a survey with a surprising finding
- Funding, an acquisition, or a major partnership
- Opening a location or creating a meaningful number of jobs
- A new product that solves a real problem in a new way
- A credible award, or an important hire
- A local story with real impact

A redesigned website, a small discount, or a blog post isn't news. Share those with your email list.

## How to write an SEO press release

### 1. Put the news in the headline

Say who did what, and why it matters, in about 60 to 90 characters. Use words people would search naturally. "Leeds bakery to give away 10,000 school breakfasts" beats "Exciting community initiative announced".

### 2. Answer everything in the first paragraph

Who, what, when, where, and why. A journalist, or an AI tool, should be able to use the first paragraph by itself.

### 3. Add proof

Numbers, method, dates, and names. If it's a survey, say how many people you asked, and when.

### 4. Include one quote that sounds like a person

"We're thrilled" adds nothing. Use the quote for an opinion or a reason that can't go anywhere else.

### 5. End with a consistent company description

Two or three sentences with your name, what you do, who for, and where. Use the same wording as your website.

## Press release template

**Headline:** [Company] [does what] [for whom or with what result]

**First paragraph:** [City, date] [Company], a [plain description], today [news]. [Why it matters, in one sentence.]

**Second paragraph:** The most important evidence: a number, finding, or example.

**Quote:** "[A real opinion or reason]," said [name], [role].

**Details:** Availability, price, dates, and method.

**About:** [Company] is a [what] based in [where], helping [who] do [what]. [Website address]

**Contact:** Name, email, and phone number. Add a link to photos.

## How to distribute it

1. **Publish it on your own site first**, in a news section, with images.
2. **Email 10 to 20 relevant journalists personally.** Explain in two sentences why it suits their readers.
3. **Use a wire service only if it reaches the right publications.** Regulated or investor news may need one.
4. **Tell partners, trade bodies, and newsletters** in your field.
5. **Follow up once**, after two or three days, with something new to add.

## How to measure results

Count original articles, not copies. Also track new linking sites, branded searches in Search Console, referral visits, and enquiries that mention the story. If a release brings only copies, the news or the targeting was weak.

## Cheaper alternatives

If you don't have news, you can still earn attention. Answer journalist requests, publish useful data, [go on podcasts](/blog/how-to-get-on-podcasts-as-a-guest), or write for trade publications. My [link building](/services/link-building) work focuses on links people choose to give.`,
    faqs: [
      { q: 'Are press releases good for SEO?', a: 'Indirectly. They can lead to independent coverage, natural links, and branded searches. Links inside distributed releases shouldn’t be relied on for rankings.' },
      { q: 'Does Google penalise press release links?', a: 'Google’s spam policies name links with optimised anchor text in distributed press releases as link spam. Plain brand links that help the reader are fine, and paid ones should be nofollow or sponsored.' },
      { q: 'Do press releases help you appear in ChatGPT?', a: 'They may help if they lead to coverage on trusted sites and keep facts about your business consistent. Copying one release to many low-quality sites adds little.' },
      { q: 'How long should a press release be?', a: 'About 300 to 500 words. Put the complete story in the first paragraph and keep the rest for proof, one good quote, and contact details.' },
      { q: 'How often should a business send press releases?', a: 'Only when there is real news. For many small businesses that is a few times a year.' },
    ],
  },
  {
    ...base,
    slug: 'rank-tracker-template',
    title: 'Free Rank Tracker Template for Google Sheets (and How to Use It)',
    teaser: 'A free rank tracker template for Google Sheets or Excel. Log keyword positions, see changes automatically, and spot what to fix, using free Search Console data.',
    category: 'SEO',
    readTime: '5 min read',
    content: `A rank tracker template is a spreadsheet that records where your pages appear in Google for chosen keywords, so you can see what's rising, falling, or stuck. You can build a useful one for free with Google Sheets and Google Search Console. For up to about 50 keywords, that's all most small businesses need.

[Download the free rank tracker template (CSV)](https://usmankhizar.com/downloads/rank-tracker-template.csv). There's no sign-up. It opens in Google Sheets, Excel, or Numbers.

## How to open the template in Google Sheets

1. Create a blank sheet.
2. Go to **File**, then **Import**, then **Upload**, and choose the CSV file.
3. Keep "Convert text to numbers, dates, and formulas" switched on.
4. Delete the three example rows after you've seen how they work, and copy the formulas down.

## What's in the rank tracker template

| Column | What goes in it |
| A. Keyword | The search you care about |
| B. Target page | The one page that should rank for it |
| C. Intent | Buy, compare, learn, or local |
| D. Priority | High, medium, or low, by business value |
| E. Country | Where you're measuring |
| F. Start position | Position when you began. Never change it |
| G. Last position | Position at the previous check |
| H. Current position | Position now |
| I. Change | Worked out for you. A positive number means you moved up |
| J. Status | Worked out for you: Top 3, Page 1, Close, or Needs work |
| K. Clicks | Last 28 days, from Search Console |
| L. Impressions | Last 28 days, from Search Console |
| M. Click rate | Worked out for you |
| N. Last checked | The date |
| O. Notes | What you changed, and when |

The notes column is the one people skip, and it's the most valuable. Without it, you can see that a page moved but not why.

## The formulas

For row 2, the template uses:

- **Change:** =IF(OR(G2="",H2=""),"",G2-H2)
- **Status:** =IF(H2="","No data",IF(H2<=3,"Top 3",IF(H2<=10,"Page 1",IF(H2<=20,"Close","Needs work"))))
- **Click rate:** =IF(OR(L2="",L2=0),"",K2/L2)

Format the click rate column as a percentage. Then add conditional formatting so changes above zero are green and changes below zero are red.

## How to fill it from Google Search Console

1. Open **Performance**, then **Search results**.
2. Choose the last 28 days and select your country.
3. Turn on clicks, impressions, click rate, and position.
4. Click **Export**, then **Google Sheets**.
5. Copy the figures for your tracked keywords into the template.

To save copying, put the export in a second tab called GSC, with the query in column A and position in column E. Then use this in the Current position column:

**=IFERROR(VLOOKUP(A2,GSC!A:E,5,FALSE),"")**

Check that position really is the fifth column in your export before relying on it.

## How to choose keywords to track

- Track 20 to 50, not 500
- Include every main service or product
- Add your brand name separately, because it behaves differently
- Give each keyword one target page
- Skip anything that wouldn't change a decision

## How often to check rankings

Weekly for important pages and monthly for everything else. Positions move daily for reasons you can't control, and people see different results depending on location and device. Look for a direction over several weeks.

## How to read the results

| What you see | What it may mean | What to do |
| Status is Close | Nearly on page one | Use the [low-hanging fruit method](/blog/low-hanging-fruit-seo) |
| Position good, click rate low | Weak title, or an AI answer above you | Rewrite the title, add something specific |
| Many keywords dropped together | Technical problem or a Google update | Check indexing and recent site changes |
| One keyword dropped | A better competitor, or old content | Compare your page with the new top results |
| The wrong page ranks | Two pages compete | Merge them or make each one distinct |

## Search Console position vs a live check

Search Console shows your average position across real searches. A live check shows one result at one moment. They often disagree, and that's normal. Don't mix the two in the same column.

There's one more thing to know. In September 2025, Google stopped supporting a setting that let tools load 100 results at once. Tools now have a harder time tracking positions beyond the first pages, and some sites saw their Search Console impressions change around that time. Be careful comparing data from before and after.

## When to pay for a rank tracker

Move to paid software when you track hundreds of keywords, need daily or city-level data, want to follow competitors, or report to several clients. I compare options in [automated SEO software](/blog/automated-seo-software).

If you'd like a reporting sheet that fills itself, that's something I build as part of [workflow automation](/services/workflow-automation).`,
    faqs: [
      { q: 'Is there a free rank tracker template?', a: 'Yes. You can download the CSV template on this page without signing up and open it in Google Sheets or Excel. It includes formulas for position change, status, and click rate.' },
      { q: 'How do I track keyword rankings in Google Sheets?', a: 'List your keywords and target pages, export position data from Google Search Console, and record it weekly or monthly. Formulas can then show changes and flag keywords close to page one.' },
      { q: 'How many keywords should I track?', a: 'Between 20 and 50 suits most small businesses. Track searches tied to your main services and products.' },
      { q: 'Why is my Search Console position different from what I see in Google?', a: 'Search Console shows an average across many searches, locations, and devices. Your own search is one result affected by where you are and what you use.' },
      { q: 'How often should I check my rankings?', a: 'Weekly for key pages and monthly for the rest. Daily movement is mostly noise.' },
    ],
  },
  {
    ...base,
    slug: 'seo-for-newsletters',
    title: 'SEO for Newsletters: How to Get Subscribers From Google',
    teaser: 'Your newsletter archive can bring subscribers every day. How to set up newsletter SEO: domain, landing page, which issues to publish, and what to leave in the inbox.',
    category: 'SEO',
    readTime: '5 min read',
    content: `SEO for newsletters means turning your best issues into web pages that rank, and sending those readers to a signup page. Email reaches people once. A good archive page can bring new subscribers for years.

It works best when you stop treating the archive as a dump of old emails and start treating it as a small website.

## Why most newsletters get no search traffic

- Issue titles are written for subscribers: "Issue #47: Some thoughts"
- Each issue covers five topics, so it isn't the best answer to any search
- The archive sits on a platform address the writer doesn't own
- Old issues have no links pointing to them
- There's no page explaining what the newsletter is and who should read it

## Step 1: Publish on a domain you control

If your platform allows it, connect your own domain or subdomain, such as news.yourbrand.com. The links and reputation you build then stay with you if you change platform. If you already have a website, putting your best articles there is often simpler still.

If the same article appears in two places, choose the main version. Some platforms let you set a canonical address that points to it. If yours doesn't, publish a rewritten or shorter version in the second place.

## Step 2: Build a landing page for the newsletter

This page can rank for searches like "marketing newsletter for dentists". Include:

1. A headline with the topic and the reader
2. What people get, and how often
3. Two or three sample issues
4. Who writes it, and why they know the subject
5. The signup form, near the top
6. Honest proof, such as real reader comments used with permission
7. A few questions: cost, frequency, and how to unsubscribe

## Step 3: Sort your issues

Not every email belongs in Google.

| Type of issue | What to do |
| Evergreen guide on one topic | Turn it into a full article |
| Several short tips | Split the strongest one into its own page |
| News or commentary | Keep it in the archive, don't optimise it |
| Personal update or offer | Email only |
| Interview or original data | Publish it as a page and promote it |

If your archive has hundreds of thin issues, consider keeping those pages out of search with a noindex tag, so your strongest pages stand out.

## Step 4: Rework an issue into an article

1. Find the search it could answer. Use Search Console, autocomplete, or your readers' questions.
2. Give the web page its own title. The email subject creates curiosity. The page title states the topic.
3. Remove "last week I mentioned" and other lines that only make sense in email.
4. Put the answer in the first paragraph.
5. Add headings, examples, and links to related issues.
6. Add a signup box after the first useful section, and another at the end.

**Subject line:** "I was wrong about discounts"

**Page title:** "Should Small Shops Offer Discounts? When They Help and Hurt"

## Step 5: Offer something related to the page

"Subscribe for updates" is weak. Connect the offer to what the person is reading. On a pricing article, offer the pricing checklist. On an SEO article, offer the monthly SEO notes. Keep the form short, and send what you promised right away.

## Step 6: Link your archive together

Create a "start here" page with your best issues grouped by topic. Link every new article to two or three older ones. Without links, last year's best issue is buried on page nine of an archive.

## Step 7: Promote through other people

Swap recommendations with newsletters that share your audience, not your exact topic. Offer an original finding to bigger newsletters. [Be a podcast guest](/blog/how-to-get-on-podcasts-as-a-guest) and send listeners to one simple address.

## Can a newsletter help your main website's SEO?

Emails themselves don't affect rankings, because search engines can't read private inboxes. But a newsletter puts new work in front of people who may link to it, share it, or search for your brand. It also gives you direct access to readers when search traffic changes.

## What to measure

- Subscribers from organic search, by page
- Signup rate for each article
- Non-brand clicks to archive pages
- How many of those subscribers still open after 60 days
- Enquiries or sales from subscribers

A page with 100 visits and 8 signups is more useful than one with 2,000 visits and 3.

## A simple schedule

Send your newsletter as usual. Once a month, choose the issue that got the most replies and turn it into a proper article. In a year you'll have twelve strong pages, all on topics your readers have already shown they care about.

If you want signups to flow into follow-up emails automatically, see [email and SMS marketing](/services/email-sms-marketing).`,
    faqs: [
      { q: 'Can newsletters rank on Google?', a: 'Yes, if issues are published as public web pages on a site Google can crawl. Emails in private inboxes can’t be indexed.' },
      { q: 'Should I put my newsletter archive on my own domain?', a: 'If you can, yes. Links and reputation then belong to your domain and stay with you if you change email platform.' },
      { q: 'Should every newsletter issue be indexed?', a: 'No. Index evergreen, single-topic issues that answer a real search. Short updates and offers can stay in email or be kept out of search.' },
      { q: 'Is it duplicate content to email an article and publish it?', a: 'No. The email isn’t indexed. Duplication only matters if the same article is public at more than one web address, so choose one main version.' },
      { q: 'How do I get newsletter subscribers from SEO?', a: 'Rank articles on topics your readers care about, place a signup form after the first useful section, and offer something directly related to the article.' },
    ],
  },
  {
    ...base,
    slug: 'customer-reviews-for-seo',
    title: 'Customer Reviews for SEO: How to Win Buyers Who Are Comparing',
    teaser: 'Customer reviews help local rankings, AI answers, and buying decisions. How to ask for useful reviews, where to show them, how to reply, and the rules to follow.',
    category: 'SEO',
    readTime: '5 min read',
    content: `Customer reviews help SEO in three ways: they support local rankings on Google Maps, they give people and AI tools independent evidence about you, and they provide the real language buyers use. Their biggest effect comes at the consideration stage, when someone already knows their options and is deciding who to trust.

## Where reviews matter in the buying journey

| Stage | What the person searches | What helps |
| Awareness | why is my boiler losing pressure | A clear guide |
| Consideration | best boiler repair company in Leeds, [company] reviews | Reviews, comparisons, and proof |
| Decision | [company] price, book boiler repair | A simple page with details and a next step |

Many businesses put all their effort into the first row. Reviews win the second, where fewer people search but more of them buy.

## Do reviews improve Google rankings?

For local results, yes. Google says that review count and score are part of local prominence, along with relevance and distance. For normal website rankings, reviews on your pages can add useful original content, but there's no simple formula where more stars means a higher position.

AI assistants also use reviews and review sites when they compare businesses. Detailed reviews give them something specific to repeat. "Great service" doesn't.

## How to ask for reviews that help

The most useful reviews mention the problem, the service, and the result. You can encourage that without writing it for people.

1. **Ask at the right moment.** Just after the job is done or the customer thanks you.
2. **Make it one tap.** Send your direct Google review link by text, WhatsApp, or email.
3. **Ask a helpful question.** "Could you say what you needed and how it went? It helps people in the same position."
4. **Ask everyone.** Don't filter for happy customers.
5. **Remind once.** Then leave it.

### A message you can copy

**"Hi [name], thanks for choosing us for [job]. Would you leave a short review? What you needed and how it went is perfect. It really helps others decide: [link]"**

A few reviews every month look more natural, and are more useful, than fifty in one week.

## Where to show reviews on your website

- **Service pages:** next to the service they describe
- **Location pages:** from customers in that area
- **Pricing pages:** from people who mention value
- **Near forms and phone numbers:** one short review is enough
- **Case studies:** the longer story, with permission

Don't hide them all on a testimonials page few people visit. And use the full quote, or a fair part of it. Never change the meaning.

## Build pages for comparison searches

People search for your name plus "reviews", and for you against a competitor. Create a page that shows recent reviews, links to the original sources, and explains how you handled complaints. Then write honest comparison pages that say when the other option is a better fit. Admitting that makes the rest believable. I explain how to do this in [best-of keywords](/blog/best-of-keywords).

## Learn from the words

Read your last 50 reviews and note what repeats:

| What customers repeat | How to use it |
| The problem before they bought | Headings and article topics |
| Why they chose you | Your main selling point |
| What nearly stopped them | FAQ answers |
| The result they value | Page titles and ads |

## How to reply to reviews

**Positive:** Thank them, mention something specific, and keep it short.

**Negative:** Acknowledge the problem, don't argue, say what you'll do, and move to a private channel. Other customers are reading how you behave.

If you work in health, law, or finance, don't confirm that someone was a client or discuss details in public.

## Rules you shouldn't break

- **Don't buy or invent reviews.** The [FTC's rule](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers) on reviews bans fake ones, including AI-written reviews from people who don't exist, and allows civil penalties. Other countries have similar laws.
- **Don't offer rewards for Google reviews.** Google's policies don't allow it.
- **Don't ask only happy customers.** Choosing who gets the link based on their answer is known as review gating, and Google prohibits it.
- **Don't expect stars in search from your own reviews.** Google doesn't show review stars for a local business or organisation that marks up reviews about itself on its own site.

## A 30-day review plan

1. **Week 1:** Get your review link, write the message, and reply to all recent reviews.
2. **Week 2:** Ask every customer from the last month.
3. **Week 3:** Add the best matching review to each service page.
4. **Week 4:** Set the request to send automatically after each completed job.

I set up the automatic part, and the monitoring, through [reputation management](/services/reputation-management).`,
    faqs: [
      { q: 'Do customer reviews help SEO?', a: 'Yes, especially local SEO. Google uses review count and score as part of local prominence. Reviews also influence clicks, buying decisions, and what AI tools can say about you.' },
      { q: 'How many Google reviews do I need?', a: 'There is no fixed number. Compare yourself with the businesses in the top three map results for your main search, then aim for a steady flow of recent, detailed reviews.' },
      { q: 'Can I offer a discount for a Google review?', a: 'No. Google’s policies prohibit offering incentives for reviews. Ask every customer in the same way, without a reward.' },
      { q: 'Should I put Google reviews on my website?', a: 'Yes. Place them beside the service or location they mention, quote them accurately, and link to the source. Marking up your own business reviews won’t normally earn stars in Google.' },
      { q: 'How should I reply to a bad review?', a: 'Reply calmly, acknowledge the issue, say what you will do, and offer a private contact. Don’t argue or share personal details.' },
    ],
  },
  {
    ...base,
    slug: 'best-of-keywords',
    title: 'How to Rank for "Best" Keywords on Google (Honestly)',
    teaser: 'Best-of keywords bring people ready to choose. How to rank for "best X for Y" searches, build a list readers trust, include yourself fairly, and get on other lists.',
    category: 'SEO',
    readTime: '5 min read',
    content: `To rank for "best" keywords, publish a genuinely useful comparison for one type of buyer, explain how you chose, include real strengths and weaknesses, and keep it up to date. Then get your business onto the lists that already rank. For most companies, the second part brings results sooner.

"Best" searches matter because the person has decided to buy something. They're choosing which one.

## What best-of keywords look like

| Pattern | Example | Difficulty |
| Best [product] | best CRM | Very hard |
| Best [product] for [audience] | best CRM for estate agents | Medium |
| Best [service] in [place] | best accountant in Leeds | Medium, with maps |
| Best [product] under [price] | best standing desk under £300 | Medium |
| Best alternative to [brand] | best alternative to Mailchimp | Easier |

The more specific the audience, the easier it is to be the most helpful result, and the better the visitors.

## First, check who ranks

Search the phrase. You'll usually see one of these:

- **Review sites and publishers:** aim to be included on their lists
- **Company blogs:** you can compete with a better list
- **Map results and directories:** work on your Google Business Profile and listings
- **Product category pages:** you need a shop page, not an article
- **Forum threads:** people want honest opinions, so your content has to be frank

This tells you whether to write a list or get onto one.

## How to write a best-of page that deserves to rank

### 1. Choose one reader

"Best project management tools" helps nobody in particular. "Best project management tools for architects" lets you judge every option against real needs.

### 2. Explain how you chose

Say what you compared, which ones you've used yourself, which you only researched, and the date. If you haven't tested something, say so. Claiming a test that didn't happen is dishonest, and readers often notice.

### 3. Give the answer first

Put the top pick for each situation in a short table at the top. People who are ready to decide shouldn't have to scroll.

### 4. Use the same points for every option

For each one, cover who it's best for, what it does well, where it falls short, how it's priced, and who should avoid it. The "who should avoid it" line builds the most trust.

### 5. Add evidence

Use your own screenshots, photos, measurements, or notes. Copying the feature list from each company's website gives readers nothing new.

### 6. Keep it current

Check prices, names, and features on a schedule. Update the year in the title only if you've checked the content.

## Can you put your own company first?

You can include yourself, but be open about it. Say "this is our product" clearly, use the same criteria, and list your real weaknesses. A list where you win every category reads like an advert.

There's also a legal side. In many countries, ads and reviews can't mislead people about who is behind them. If you earn affiliate commission, disclose it.

Often the better choice is to publish a page about when you're the right fit and when you aren't. It's honest, and it still answers a buyer's question.

## How to get onto other best-of lists

1. Search your main "best" keywords and write down every list on the first two pages.
2. Ask ChatGPT, Gemini, and Perplexity the same question. Note the sources they link to.
3. Remove lists that only accept payment or have no real standards.
4. Contact the author with a short message: who you help, what makes you different from those already listed, and proof.
5. Offer access, data, or an image that makes the update easy.
6. For directories and review sites, complete your profile and collect honest reviews.

### A message you can adapt

**"Hi [name], your list of [topic] is one of the few that covers [specific thing]. We make [product] for [audience], which isn't covered yet. Here's a page with pricing and limits: [link]. Happy to give you free access to check it. No problem if it isn't a fit."**

## Why best-of lists matter for AI search

When someone asks an AI tool for a recommendation, it often looks at comparison pages and reviews. Being described in the same way on several independent lists makes you easier to recommend for a specific need. That is a core part of [ranking in ChatGPT](/blog/how-to-rank-in-chatgpt).

## Common mistakes

- Listing 50 options with one line each
- Ranking by commission rather than quality
- Writing one page for each year and leaving the old ones live
- Publishing "best" lists far outside your field
- Calling yourself "the best" with no evidence

## What to do this week

Pick one "best [service] for [audience]" search. Check the results. If publishers fill page one, send five messages. If company blogs do, plan a better list. For the reviews you'll need either way, read [customer reviews for SEO](/blog/customer-reviews-for-seo).`,
    faqs: [
      { q: 'What are best-of keywords?', a: 'Searches that include "best", such as "best CRM for estate agents". They usually come from people comparing options before buying, so they often convert better than general searches.' },
      { q: 'How do I rank for "best" keywords?', a: 'Focus on one audience, explain how you chose, compare every option on the same points, show real evidence, and keep it updated. Also ask to be included on lists that already rank.' },
      { q: 'Can I include my own product in a best-of list?', a: 'Yes, if you clearly say it’s yours, judge it by the same criteria, and are honest about weaknesses. Hidden self-promotion damages trust and may break advertising rules.' },
      { q: 'How do I get my business on best-of lists?', a: 'Find lists that rank or are cited by AI tools, contact the author with a clear reason and proof, and offer access. For directories and review sites, complete your profile and collect genuine reviews.' },
      { q: 'Are best-of articles still useful with AI search?', a: 'Yes. AI tools often use comparison pages and reviews when asked for recommendations, so being on credible lists can affect whether you are mentioned.' },
    ],
  },
  {
    ...base,
    slug: 'fake-ai-review-videos',
    title: 'Fake AI Review Videos: How to Protect Your Brand on Google and ChatGPT',
    teaser: 'Fake YouTube review videos can rank for your brand name and shape AI answers. How to spot them, collect evidence, report them, and take back your search results.',
    category: 'AI search',
    readTime: '5 min read',
    content: `Fake AI review videos are clips that use AI voices, avatars, or scripts to pretend someone has tried a product. They can appear when people search your brand plus "review", and AI tools may use them as a source. To protect your brand, check your name every month, record evidence, report clear violations, and publish better, honest answers to the same searches.

It's a growing problem. In 2026, [ABC News](https://goodmorningamerica.com/news/story/visual-investigation-scores-online-resellers-ai-fool-customers-132762385) found retailers using AI to show craftspeople who don't exist, and South Korea's [SBS](https://news.sbs.co.kr/english/endPagePrintPopup.do?news_id=N1008817766) reported AI-made "real customer" review ads on YouTube.

## Why fake review videos appear

- **Affiliate income.** A mass-produced "honest review" sends viewers to a link that pays commission.
- **Traffic.** Brand plus "review" is an easy search to target when the brand hasn't answered it.
- **Competitors.** The review criticises you and recommends somebody else.
- **Scams.** The video sends people to a copy of your site, or to a fake support number.

The first two are the most common. Don't assume a competitor is behind it without proof.

## How to spot a fake AI review video

| Sign | Why it matters |
| The product is never held or used | A real reviewer can usually show it |
| Only stock footage and your own website images | No sign of access |
| Wrong features, prices, or company details | The script was generated |
| The channel posts many unrelated "reviews" a day | Mass production |
| An even voice, or lips that don't match | Possibly synthetic |
| The same script with different brand names | A template |
| A link pushed in the first lines | The aim is commission |

One sign isn't proof. Plenty of honest creators use AI voices or don't show their face. And a negative review by a real customer isn't fake just because you dislike it.

## Step 1: Audit your brand results

Once a month, in a private browser window:

1. Search Google for your brand plus **review**, **reviews**, **scam**, **legit**, **vs**, and **alternative**.
2. Repeat it in the Videos tab and on YouTube.
3. Ask ChatGPT, Gemini, and Perplexity: "Is [brand] any good?" and "What do reviews say about [brand]?"
4. Open the sources they link to.
5. Record the address, position, claim, and date in a sheet.

## Step 2: Save the evidence

Before you report anything, save the video address, channel address, upload date, screenshots, the false statements with timestamps, and your proof that they're wrong. Videos can be edited or deleted.

## Step 3: Choose the right response

| Problem | What to do |
| Pretends to be your company | Report impersonation to YouTube |
| Uses your video, images, or music | Copyright removal request, if you own the rights |
| Sends people to a scam | Report the video, the website, and its host, and warn customers |
| Uses your face or voice without permission | YouTube's privacy or likeness process |
| Makes false, harmful claims | Report it, and speak to a lawyer about defamation |
| Undisclosed AI or affiliate content | Report it under the platform's rules |
| Honest criticism | Reply and fix the problem |

Copyright claims are legal statements. Only use them for work you own, never to remove criticism.

## Step 4: Publish the answer people were looking for

Reporting is slow and not always successful. The part you control is what else ranks.

- **A "[brand] reviews" page** with recent customer reviews, links to the independent sources, and a fair account of common complaints
- **Your own YouTube video** showing the product in use, with prices and limits, titled with the words people search
- **Real reviews from real customers and creators.** You can give access, but don't control the opinion, and make sure any gift or payment is disclosed
- **Complete profiles** on Google, trade directories, and relevant review sites
- **A page listing your official channels**, so customers can check who is genuine

## Step 5: Correct AI answers

You can't edit what ChatGPT says, but you can improve what it reads. Look at the sources in the answer. Fix wrong details on sites you control, ask publishers to correct errors, and put a clear statement of the facts on your own site. Then use the feedback button in the tool and check again in a few weeks.

## What not to do

- Don't post fake positive reviews to balance it. That can break consumer law
- Don't threaten honest reviewers
- Don't share the fake video widely, because that sends it more views
- Don't pay anyone who promises to "delete" results

## Prevention checklist

1. Claim your brand name on YouTube and the main social platforms.
2. Publish at least one honest video about each main product.
3. Collect [customer reviews](/blog/customer-reviews-for-seo) every month.
4. Set alerts for your brand name with "review" and "scam".
5. Repeat the brand audit monthly.

I can run the audit, monitoring, and content work for you through [reputation management](/services/reputation-management), or check what AI tools say with [citation monitoring](/services/geo-consulting/citation-monitoring).`,
    faqs: [
      { q: 'What are fake AI review videos?', a: 'Videos that use AI scripts, voices, or avatars to pretend someone has used a product. Many exist to earn affiliate commission or ad money, and some lead to scams.' },
      { q: 'How can you tell if a YouTube review is fake?', a: 'Look for a product that is never shown in use, stock footage, wrong details, and a channel posting many unrelated reviews. Several signs together are stronger evidence than one.' },
      { q: 'Can I get a fake review video removed from YouTube?', a: 'Sometimes. Report impersonation, scams, stolen footage, or misuse of your likeness through the matching YouTube process. Honest criticism normally stays up.' },
      { q: 'Can fake videos affect what ChatGPT says about my brand?', a: 'They can if an AI tool uses them, or pages repeating them, as sources. Publishing accurate information and earning independent reviews gives these tools better sources.' },
      { q: 'How often should I check my brand search results?', a: 'Monthly for most businesses. Check weekly during a launch, a dispute, or after finding a fake.' },
    ],
  },
  {
    ...base,
    slug: 'how-to-get-on-podcasts-as-a-guest',
    title: 'How to Get on Podcasts as a Guest (Pitch Template Included)',
    teaser: 'How to become a podcast guest: find shows your customers hear, choose three strong topics, send a pitch hosts answer, and turn each episode into links and leads.',
    category: 'Marketing',
    readTime: '6 min read',
    content: `To get on podcasts as a guest, choose 20 shows your customers already listen to, prepare three specific topics you can teach, and send each host a short pitch that mentions their show and says what listeners will learn. You don't need to be famous. You need something useful to say, and proof that you can say it clearly.

Podcast guesting builds trust, puts your name in front of a focused audience, and often earns a relevant link from the show notes.

## What makes a good podcast guest?

Hosts need episodes their listeners will finish. They look for:

- One clear area of expertise
- Specific stories and examples
- An opinion that isn't the same as everyone else's
- Good sound and a reliable connection
- Someone who won't turn the episode into an advert

If that's you, a small following won't stop you, especially on smaller shows.

## Step 1: Decide what you want from it

| Goal | Shows to look for |
| Customers | Podcasts your buyers hear, even tiny ones |
| Links and SEO | Shows with a website and real show notes |
| Reputation in your field | Industry shows that peers respect |
| Practice | New shows with friendly hosts |

A show with 200 of the right listeners can be worth more than one with 20,000 of the wrong ones.

## Step 2: Find the right podcasts

1. Ask five customers what they listen to.
2. Search Apple Podcasts, Spotify, and YouTube for your customer's job or problem, not only your own topic.
3. Search Google for the name of someone similar to you plus "podcast guest" or "episode".
4. Look at guest-matching websites, but check each show's quality.
5. Remove shows that haven't published in the last two months, or never have guests.

Listen to at least one full episode before you write. It shows.

## Step 3: Prepare three topics

Titles beat subjects. "Marketing" is a subject. These are topics:

- "Why your best customers never leave reviews, and how to ask"
- "Three pages every small business website is missing"
- "What we'd stop doing if our marketing budget was halved"

For each one, write three points and one story. This also makes the interview easier.

## Step 4: Make a one-page guest profile

Keep it on your website or in a shared document:

1. A two-sentence bio
2. Your three topics
3. A clear photo
4. Links to past interviews, or a two-minute video of you talking
5. Your microphone and location or time zone
6. The one link you'd like in the show notes

No past episodes? Record yourself answering one question on your phone. That's enough to show how you speak.

## Step 5: Send a short pitch

**Subject:** Guest idea: [specific topic] for [show name]

**"Hi [host], I liked your episode with [guest], especially the point about [detail]. It made me think of something your listeners ask about: [problem].**

**I'm [name]. I [what you do, with one piece of proof]. I could cover:**

**1. [Topic title]**
**2. [Topic title]**

**Here's a short clip of me speaking: [link]. Would either suit the show?"**

Keep it under 150 words. Don't attach files, and don't send the same message to every host.

## Step 6: Follow up once or twice

Wait a week, then reply to the same email with one new idea. If there's still no answer after a second try, leave it and pitch again in six months with something new.

## Step 7: Be easy to interview

- Use a wired connection if you can, headphones, and a quiet room with soft furnishings
- Keep answers to a minute or two, then stop
- Give examples with names, numbers, and mistakes, as long as you're allowed to share them
- Say "I don't know" when you don't
- Mention your offer once, when asked

Give listeners one simple place to go. A short address on your own site works better than five social links.

## Step 8: Get more from every episode

1. Ask for a link to a relevant page in the show notes.
2. Share the episode on the day it's released and tag the host.
3. Cut three to five short clips, with permission.
4. Turn your best answer into an article on your own site.
5. Add the episode to your guest profile.
6. Thank the host, and introduce them to another good guest.

## Do podcasts help SEO?

They can. Show notes often link to guests, and a link from a relevant, real show is the kind you want. Interviews also create independent pages that connect your name with your subject, which helps people and AI tools understand what you're known for. Some links will be nofollow. Take the interview if the audience is right, either way.

## Should you pay to be a guest?

Usually not. Paid spots can make sense as advertising if the audience is right and the payment is disclosed. But a link you've paid for should be marked as sponsored or nofollow, so don't buy a spot for SEO.

## How many podcasts should you pitch?

Start with 20 good pitches over a month. Improve the topics after every ten. If nobody replies, the problem is normally the topic or the choice of show, not your follower count.

Need the page, positioning, and topics ready before you pitch? That's part of the brand work I do. [Tell me what you want to be known for](/contact).`,
    faqs: [
      { q: 'How do I become a podcast guest with no experience?', a: 'Start with smaller shows your customers hear. Prepare three specific topics, record a two-minute clip of yourself speaking, and send short personal pitches that explain what listeners will learn.' },
      { q: 'How do I find podcasts looking for guests?', a: 'Ask customers what they hear, search podcast apps for your customer’s problem, look up where similar experts have appeared, and check guest-matching sites. Only pitch active shows that have guests.' },
      { q: 'What should a podcast guest pitch include?', a: 'A specific detail about the show, two or three topic titles, one piece of proof that you know the subject, and a short clip of you speaking. Keep it under 150 words.' },
      { q: 'Do podcast guests get paid?', a: 'Most don’t. The value is usually trust, reach, relationships, and a link. Well-known guests and special events can be exceptions.' },
      { q: 'Is being a podcast guest good for SEO?', a: 'It can be. Show notes often include a relevant link, and interviews connect your name with your topic on independent websites.' },
    ],
  },
]
