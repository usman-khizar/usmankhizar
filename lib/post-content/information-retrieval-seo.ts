// Guide: information retrieval and SEO, written in Usman's first-person voice. Rendered by PostBody.
// Facts checked on primary sources on 9 December 2026:
// help.openai.com/en/articles/9237897-chatgpt-search, developers.openai.com/api/docs/bots,
// developers.google.com/search/docs/appearance/ai-features.
// Keywords (Ahrefs US, 9 Dec 2026): "information retrieval search engine optimization" 150/mo,
// "retrieval optimization" 40, "search engine optimization information retrieval" 30,
// "information retrieval search query optimization" 30, "what is information retrieval" 200 (KD 25).
// Cross-site rule: b2bbound.com owns "how does chatgpt search work"; this post must not target it.

export const informationRetrievalSeo = `Information retrieval search engine optimization means making your pages easy for a search system to find, match, and pull out when someone asks a question. Every search engine, and every AI assistant that searches the web, is an information retrieval system at its core. If you understand the three steps it follows (collect, retrieve, rank), most SEO and AI search advice stops looking like a list of tricks and starts looking like common sense.

I came to SEO from the practical side: ranking pages for clients, then watching ChatGPT and Google's AI answers start quoting some of those pages and ignoring others. The pages that kept getting picked up had one thing in common. They were easy to retrieve. This post is how I explain retrieval to clients and students, and how I use it when I plan content.

## What is information retrieval?

Information retrieval (IR) is the field of finding the documents, or parts of documents, that best match a need for information. A library catalogue is an IR system. So is Google. So is the search step inside ChatGPT.

Almost every IR system does the same three jobs:

1. **Collect and index.** A crawler fetches pages, and the system stores them in a form it can search quickly.
2. **Retrieve.** When a query arrives, the system pulls a shortlist of candidate documents from the index. Speed matters here, so this step is fairly rough.
3. **Rank.** A slower, smarter step orders the shortlist so the best matches come first.

AI search adds a fourth job on top: **generate**. The model reads the top results and writes an answer, with links to some of the sources it used.

![The four stages a page passes through before it is cited: crawl and index, retrieve, rank, generate](/blog-images/information-retrieval-seo/stages.jpg)
Your page can drop out at any of these four stages. SEO work is mostly about not dropping out early.

## Why I think about SEO as a retrieval problem

When a page doesn't rank, or isn't cited in AI answers, I ask one question first: **at which stage did it drop out?** That question saves a lot of wasted work.

| Stage | What goes wrong | What I check |
| Collect and index | The page was never crawled, or was crawled and not indexed | Robots.txt, noindex tags, canonical tags, Search Console's page indexing report |
| Retrieve | The page is indexed but never makes the shortlist for the query | Does the page use the words and entities people search with? Is the topic clear from the title, headings and first paragraph? |
| Rank | The page makes the shortlist but loses to better pages | Depth, freshness, evidence, links, how well it answers the exact question |
| Generate | The page ranks, but the AI answer quotes someone else | Is there a short, quotable answer? Are the key facts in plain sentences, or hidden in images and tabs? |

Most people jump straight to the rank stage: more links, more words. In my experience, a surprising number of pages never get past stage one or two.

## How retrieval actually matches a query to your page

There are two broad ways a system can match a query to a document. You don't need the maths, but knowing the difference changes how you write.

### Lexical retrieval: matching words

The classic approach scores documents by the words they share with the query, giving more weight to rare words and less to common ones. BM25 is the best-known formula of this kind and is still used widely. Lexical matching is why the exact words people use still matter. If people search "invoice software for contractors" and your page only says "billing platform for trade businesses", a word-matching system may never connect the two.

### Semantic retrieval: matching meaning

Newer systems turn both the query and the document into embeddings: lists of numbers that capture meaning. Pages whose meaning sits close to the query's meaning get retrieved, even when the words differ. This is how a search for "why is my site not showing in ChatGPT" can find a page titled "How to rank in ChatGPT".

### Hybrid retrieval

Many modern systems combine the two and then re-rank the shortlist with a stronger model. Search engines don't publish exactly how they mix these signals, so I don't pretend to know Google's or OpenAI's formula. The practical lesson is the same either way: **use the words your audience uses, and make the meaning of each section unmistakable.**

## Passages, not just pages

Here is the part that changed how I write. Retrieval systems, especially the ones feeding AI answers, often work with sections of a page rather than the whole page. A long article may be split into chunks, and each chunk competes on its own.

That means a brilliant page with one vague section can lose that section's query to a weaker page that answers it cleanly. So I now write every H2 section as if it might be read alone:

- The heading says what the section answers, in the words a searcher would use.
- The first sentence under the heading answers it directly.
- The section names the thing it's talking about instead of saying "it" or "this tool" and relying on earlier context.
- Facts, numbers and steps are in text, not only in an image or an accordion.

## Retrieval optimization for AI search

Retrieval optimization is the same idea applied to AI assistants. Before ChatGPT or Google's AI features can quote you, your page has to be retrievable by their systems. Two facts from the platforms themselves matter most:

- **ChatGPT:** OpenAI says sites need to allow its OAI-SearchBot crawler to be shown in ChatGPT search answers, and that ChatGPT "typically rewrites your query into one or more targeted queries" before searching. ([OpenAI Help](https://help.openai.com/en/articles/9237897-chatgpt-search), [OpenAI crawler docs](https://developers.openai.com/api/docs/bots))
- **Google:** Google says a page must be indexed and eligible to show with a snippet to appear in AI Overviews or AI Mode, and that optimising for generative AI search is "still SEO". It also says you don't need new machine-readable files or special markup for it. ([Google Search Central](https://developers.google.com/search/docs/appearance/ai-features))

So retrieval optimization isn't a new discipline. It's technical SEO plus clear writing, judged at the level of sections and sub-questions instead of whole pages. I cover the ChatGPT side step by step in [how to rank in ChatGPT](/blog/how-to-rank-in-chatgpt), and the wider picture in [what generative engine optimization is](/blog/what-is-generative-engine-optimization).

## Information retrieval search query optimization: the other side

People also search for "information retrieval search query optimization", and it can mean two things.

**From the search engine's side**, it means improving the query before searching: fixing spelling, expanding it with synonyms, or splitting it into several narrower queries. AI search does a lot of this. Google calls one version of it query fan-out, and I've written a separate guide on [query fan-out and what it means for your content](/blog/query-fan-out).

**From your side**, it means choosing which queries a page should be retrieved for. My process is simple:

1. Write down the main question the page answers.
2. List the follow-up questions a real buyer would ask next. Customer calls, sales emails and Google's "People also ask" box are the best sources.
3. Group the follow-ups that belong on the same page, and give each one its own clearly labelled section.
4. Split off any follow-up that deserves a full page of its own, and link the two pages together.

## My retrieval checklist before I publish

- The page is indexable, in the sitemap, and not blocked for Googlebot, Bingbot or OAI-SearchBot.
- The title, H1 and first two sentences state the topic in the searcher's words.
- Every H2 answers one question, and its first sentence is the answer.
- Key facts are in plain text, with a source where I'm quoting someone.
- The page names entities clearly: the product, the company, the place, the person.
- It links to the pages that cover the next questions, and those pages link back.
- I've searched the main question in Google and ChatGPT to see which sources they use now, and made sure my page offers something theirs doesn't.

## Where to start

If you only do one thing after reading this, pick your five most important pages and ask the stage question for each: did it drop out at indexing, retrieval, ranking or generation? You'll usually find the fix is smaller than you expected.

If you want a second pair of eyes on it, I do this kind of review as part of my [SEO and AI search services](/services). And if you'd like to learn to do it yourself, it's a core part of what I teach in [my training](/training).`
