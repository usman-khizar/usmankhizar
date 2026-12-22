import type { FullPost } from '../posts'

// Content and social cluster. Topic ideas came from a competitor's top-pages export (22 Dec 2026); every article is written from scratch.
// Volumes from that export: how often to post on instagram 300 US, content creation ideas 250 IN, how many videos can you upload to youtube a day 100 US,
// linkedin hacks 60 US, tiktok to youtube 40 US, youtube shorts seo 30 IN. Written as advice, not case studies: never add invented results.
// Checked 22 Dec 2026: YouTube Help (feature access, three-minute Shorts), Buffer's Instagram and LinkedIn studies, Meta original-content rules.
// YouTube publishes no exact daily upload number. Don't add one.

const base = { author: 'Usman Khizar', date: '2026-12-22' }

export const socialPosts: FullPost[] = [
  {
    ...base,
    slug: 'content-creation-ideas',
    title: '40 Content Creation Ideas for Business (Plus How to Never Run Out)',
    teaser: 'Forty content creation ideas for blogs, video, and social, grouped by goal: get found, build trust, and sell. Includes a simple system for finding new ones each week.',
    category: 'Marketing',
    readTime: '6 min read',
    content: `The best content creation ideas come from your customers: the questions they ask, the doubts they have before buying, and the results they want. Start there and you'll rarely run out. Below are 40 ideas grouped by what they do for your business, followed by a weekly system for finding more.

## Which content ideas should you start with?

| Your goal | Start with |
| Get found by new people | Ideas 1 to 12 |
| Build trust | Ideas 13 to 24 |
| Turn followers into customers | Ideas 25 to 34 |
| Create with very little time | Ideas 35 to 40 |

## Content ideas that help people find you

1. Answer the question you hear most on sales calls
2. Explain what your service costs, and why prices vary
3. Compare two options your customers choose between
4. Write a beginner's guide to one small task
5. List the mistakes people make before they hire someone
6. Explain a term everyone in your field uses and nobody defines
7. Make a checklist for a job your customer does every month
8. Cover what changed this year in your industry
9. Explain how to choose a provider, even if it isn't you
10. Share the tools you use, and what each one is bad at
11. Answer "is it worth it?" for something people hesitate over
12. Make a local guide linked to your trade

## Content ideas that build trust

13. Show your process from first message to finished job
14. Share a mistake you made, and what you changed afterwards
15. Explain why you turned a job down
16. Show a before and after, with permission
17. Introduce the person who does the work
18. Break down a public example in your field, fairly
19. Share an opinion most of your industry would argue with
20. Correct a common myth, with evidence
21. Show the part of the work customers never see
22. Explain how you check quality
23. Interview a customer about their problem, not about you
24. Post a photo from the job and say what's happening in it

## Content ideas that sell

25. Explain who your service isn't for
26. Answer the biggest objection directly
27. Show exactly what happens after someone contacts you
28. Turn one customer's story into a case study, with permission
29. Compare doing it yourself with hiring someone
30. Show what's included at each price
31. Share a review, and the story behind it
32. Announce how many places you have left, only if it's true
33. Offer a free check, template, or short call
34. Explain what waiting costs, without scaring people

## Content ideas for busy weeks

35. Turn an email you wrote to a customer into a post
36. Read an old article and share the one line that still matters
37. Update last year's best post
38. Record a one-minute answer to one question
39. Ask your audience to choose between two options
40. Share a useful article by someone else and add your view

## How to turn one idea into a week of content

Take idea 2, what your service costs:

| Day | Format | Angle |
| Monday | Article or web page | The full price guide |
| Tuesday | Short video | The one thing that changes the price most |
| Wednesday | Carousel | Three example budgets |
| Thursday | Text post | A pricing mistake customers make |
| Friday | Email | A question: what surprised you about the cost? |

One idea, five pieces, and they all support each other. More on how to do this for each platform in [social media posting strategy](/blog/social-media-posting-strategy).

## A weekly system for finding ideas

Spend 20 minutes on this each week.

1. **Check your inbox and messages.** Write down every question, word for word.
2. **Check Search Console.** Look for questions your site appears for but doesn't answer well.
3. **Look at autocomplete.** Type your service into Google and YouTube, then add "how", "cost", and "vs".
4. **Read comments and reviews.** Your competitors' three-star reviews show what people wish was better.
5. **Ask your team.** What did they have to explain twice this week?

Keep it all in one list with four columns: idea, who it's for, goal, and format. Each week, choose the two that are closest to a sale and one that's fun to make.

## How to choose a good idea

Ask three questions:

- Would a real customer care?
- Can I add something from my own experience?
- What should someone do or believe afterwards?

If you get two weak answers, drop it.

## Should you use AI for content ideas?

It's useful for expanding a list and finding angles, but it gives everyone similar ideas. Give it your customer questions first and ask it to group them. The best part has to come from you. Here's how to [make ChatGPT sound more human](/blog/humanize-chatgpt-content).

## Your next step

Pick three ideas from this list: one to be found, one to build trust, and one to sell. Put a date next to each. If you'd like to learn how to plan and make all this yourself, take a look at my [live training](/training).`,
    faqs: [
      { q: 'What are good content creation ideas for beginners?', a: 'Answer the question customers ask most, explain what your service costs, show how you work, correct a common myth, and share a checklist. They need knowledge you already have.' },
      { q: 'How do I come up with content ideas every day?', a: 'Save every customer question, comment, and search query in one list. A 20-minute weekly review of messages, Search Console, autocomplete, and reviews gives you more than you need.' },
      { q: 'What type of content gets the most engagement?', a: 'It depends on the platform and audience. Specific, useful, or surprising content usually does better than announcements. Test formats and compare saves, shares, replies, and enquiries.' },
      { q: 'How can I turn one idea into several pieces of content?', a: 'Start with one complete piece, such as an article or long video. Pull out one tip for a short video, the steps for a carousel, an opinion for a text post, and a question for email.' },
      { q: 'Can I use AI to create content ideas?', a: 'Yes, to group and expand ideas. Give it real customer questions and your own opinions, or the ideas will be the same ones everyone else gets.' },
    ],
  },
  {
    ...base,
    slug: 'social-media-posting-strategy',
    title: 'Social Media Posting Strategy: A Simple Plan for Small Teams',
    teaser: 'Build a social media posting strategy you can keep: choose platforms, set content themes, plan a realistic schedule, reuse one idea, and measure what brings customers.',
    category: 'Marketing',
    readTime: '5 min read',
    content: `A social media posting strategy is a plan for what you post, where, how often, and why. For a small team, the best one is usually one main platform, one supporting platform, three content themes, and a schedule you can keep for three months. Being consistent on one platform beats being half-present on five.

## Step 1: Choose one goal

| Goal | What to measure |
| Be known by the right people | Reach among non-followers, profile visits |
| Build trust | Saves, shares, replies, returning viewers |
| Get enquiries | Messages, link clicks, bookings |
| Hire people | Applications |

Trying to do all four at once usually produces content that does none of them.

## Step 2: Choose your platforms

Go where your customers already pay attention and where you can make the format well.

| Platform | Often a good fit for | Main format |
| LinkedIn | B2B, consultants, hiring | Text posts, documents, video |
| Instagram | Local, visual, and lifestyle businesses | Reels, carousels, Stories |
| TikTok | Consumer brands and personalities | Short video |
| YouTube | Anything people search or research | Long videos and Shorts |
| Facebook | Local communities and events | Groups, video, photos |
| WhatsApp | Existing customers and enquiries | Broadcasts, Channels |

Pick one as your main platform. Use a second to reuse your best work.

## Step 3: Set three content themes

Themes stop you starting from nothing each time. A simple set:

1. **Teach:** answer questions and explain things
2. **Prove:** show work, process, reviews, and results you can back up
3. **Connect:** opinions, people, and behind the scenes

Then add a fourth type occasionally: a direct offer. A balance I like is two teaching posts, one proof post, and one connecting post, with an offer every week or two.

Need topics? Here are [40 content creation ideas](/blog/content-creation-ideas).

## Step 4: Set a schedule you can keep

| Time you have each week | Realistic plan |
| 1 to 2 hours | 2 posts on one platform |
| 3 to 5 hours | 3 to 4 posts on one platform, 2 reused on another |
| A full-time person | 4 to 5 posts on the main platform, daily replies, a second platform |

Start lower than you think you can manage. You can always add more. For platform details, see [how often to post on Instagram](/blog/how-often-to-post-on-instagram).

## Step 5: Make content in batches

1. **Week 1, one hour:** choose the month's topics.
2. **Every Monday, one hour:** write or outline the week's posts.
3. **Once every two weeks, two hours:** record all video in one session.
4. **Every day, 15 minutes:** reply to comments and messages.

Keep one empty slot each week for something timely.

## Step 6: Adapt, don't copy

The same idea can go everywhere, but each platform needs its own version. Say you fit kitchens:

- **YouTube:** an eight-minute walk through a full project
- **Shorts or Reels:** the one mistake that added two days
- **LinkedIn:** what the project taught you about quoting
- **Instagram carousel:** five things to decide before ordering
- **Email:** the full story, with a link

## Step 7: Reply

Comments and messages are where trust turns into business. Answer real questions fully, move price talks to messages, and write down good questions for future posts. An account that posts but never answers feels like an advert.

## Step 8: Review once a month

Write down your top three and bottom three posts, and what was different: topic, opening line, format, or length. Then check the numbers for your one goal. Make more of what worked, drop one thing that didn't, and change one variable at a time.

## A one-week example

| Day | Theme | Post |
| Monday | Teach | Answer one customer question |
| Tuesday | None | Reply and collect questions |
| Wednesday | Prove | Show part of a real job |
| Thursday | Connect | An opinion, or a lesson |
| Friday | Teach | A short checklist |

## Best time to post on social media

Studies disagree, because audiences differ. Use your own analytics to see when followers are active, test two time slots for a month, and compare. Topic and first line usually matter more than the hour.

## Common mistakes

- Choosing platforms because competitors use them
- Posting daily for two weeks and then vanishing
- Selling in every post
- Chasing trends your customers don't care about
- Judging everything by likes

If the hard part is finding time, a lot of planning, reuse, and reporting can be automated while a person keeps control of the ideas. See [marketing automation](/services/marketing-automation).`,
    faqs: [
      { q: 'What is a social media posting strategy?', a: 'A plan for what you post, on which platforms, how often, and for what goal. It should include content themes, a schedule, time for replies, and a monthly review.' },
      { q: 'How often should a small business post on social media?', a: 'Two to four good posts a week on one main platform is a realistic start. Only add more when you can keep the quality and still answer comments.' },
      { q: 'Which social media platform is best for small business?', a: 'The one your customers use, in a format you can make well. LinkedIn often suits B2B, Instagram suits visual and local businesses, and YouTube suits topics people research.' },
      { q: 'Should I post the same content on every platform?', a: 'Use the same idea but adapt the format, opening, and length for each. Remove watermarks from other apps and write a new caption.' },
      { q: 'What is the best time to post on social media?', a: 'It depends on your audience. Check when your followers are active, test two time slots for a month, and keep the better one.' },
    ],
  },
  {
    ...base,
    slug: 'how-often-to-post-on-instagram',
    title: 'How Often to Post on Instagram in 2027 (Based on Real Data)',
    teaser: 'How often should you post on Instagram? What a study of 2 million posts found, realistic schedules for Reels, carousels, and Stories, and when posting more hurts.',
    category: 'Marketing',
    readTime: '5 min read',
    content: `For most businesses, 3 to 5 Instagram posts a week is the best balance of growth and effort. Posting more can bring more reach, but only if you can keep the quality. If you can only manage two good posts, do two.

## What the data says

Buffer studied [more than 2 million posts from about 102,000 accounts](https://buffer.com/resources/how-often-to-post-on-instagram/). Compared with posting once or twice a week, average reach per post was higher for accounts posting more often:

| Posts a week | Reach per post, compared with 1 to 2 |
| 1 to 2 | Baseline |
| 3 to 5 | About 12% higher |
| 6 to 9 | About 18% higher |
| 10 or more | About 24% higher |

Two things stand out. The biggest step for the least extra work is going from one or two to three to five. After that you do a lot more work for smaller gains.

There are limits to this data. It covers accounts using Buffer, it looks at feed posts and not Stories, and it shows a link, not proof that posting more caused the growth. People who post more may also be better at it.

## How often to post by format

| Format | Sensible starting point | What it's good for |
| Reels | 2 to 3 a week | Reaching people who don't follow you |
| Carousels | 1 to 2 a week | Saves, teaching, and detail |
| Single photos | When you have a strong one | Proof, people, and news |
| Stories | Most days you're active | Staying close to followers |

These are my starting points, not Instagram's rules. Your own results should change them.

## How often to post for your situation

- **New account:** three posts a week for 12 weeks. You need enough posts to learn what works.
- **Local business:** three posts a week plus regular Stories. Real work, people, and local detail beat polished graphics.
- **One-person business:** two posts a week and daily replies. Protect your time.
- **Shop:** four or five posts a week, mixing products in use, reviews, and answers to questions.
- **Personal brand:** three to five a week, with a clear subject people can describe.

## Can you post too much on Instagram?

Yes, in practice. There may be no simple penalty for posting often, but too much becomes a problem when:

- Quality drops, and people scroll past
- You stop replying to comments and messages
- You start reposting other people's content to fill gaps
- You burn out and disappear for a month

The third one now has a direct cost. In 2026 Instagram said it would stop recommending accounts that regularly repost others' work without adding something meaningful, according to [reports on the update](https://keywordseverywhere.com/news/instagram-algorithm-updates/). Adding a border or a credit doesn't count.

## How to find your own number

1. **Weeks 1 to 4:** post three times a week. Record reach, saves, shares, and enquiries.
2. **Weeks 5 to 8:** post five times a week with the same mix of topics and formats.
3. **Compare the average per post, and the weekly total.**
4. **Ask whether the extra posts were worth the extra hours.**

If weekly reach rises and the average per post holds, keep the higher number. If the average falls and enquiries don't change, go back.

## What matters more than frequency

Instagram's head, Adam Mosseri, has named watch time, likes, and sends (people sharing a post in messages) as important ranking signals. You can influence those with:

- A first line or first second that gives a reason to stay
- One idea per post
- Something worth sending to a friend
- Original footage and photos
- A caption that adds information

More on this in [how to grow on Instagram](/blog/how-to-grow-on-instagram).

## A weekly schedule you can copy

| Day | Post |
| Monday | Reel answering one question |
| Wednesday | Carousel with steps or a checklist |
| Friday | Reel or photo showing real work |
| Most days | One or two Stories, plus 15 minutes of replies |

That's three posts, two formats, and time left to run your business. To fit it with your other channels, use this [posting strategy](/blog/social-media-posting-strategy).`,
    faqs: [
      { q: 'How often should you post on Instagram?', a: 'Three to five times a week suits most businesses. Buffer’s study of over 2 million posts found higher reach per post at that level than at one or two posts a week.' },
      { q: 'Is it bad to post on Instagram every day?', a: 'No, if you can keep the quality and still reply to people. If daily posting makes your content weaker or leads to burnout, three good posts a week is better.' },
      { q: 'How many Reels should I post a week?', a: 'Two to three is a good starting point. Track reach among non-followers and shares for a month before adding more.' },
      { q: 'How often should I post Instagram Stories?', a: 'Most days you’re active, with one to three useful Stories. They mainly reach people who already follow you.' },
      { q: 'Does posting more often help you grow on Instagram?', a: 'It is linked to faster growth, but the gains get smaller as you post more, and studies can’t prove that frequency alone is the cause. Topic and quality still decide a lot.' },
    ],
  },
  {
    ...base,
    slug: 'how-to-grow-on-instagram',
    title: 'How to Grow on Instagram Without Tricks: A 90-Day Plan',
    teaser: 'How to grow on Instagram in 2027: fix your profile, make posts people send to friends, use search and collaborations, and follow a 90-day plan. No bought followers.',
    category: 'Marketing',
    readTime: '5 min read',
    content: `To grow on Instagram, become known for one clear subject, make original posts people want to send to someone, and give new visitors a profile that explains why they should follow. Then keep going long enough to learn what your audience responds to. Most follower "hacks" bring people who never look at your posts again.

## How Instagram decides who sees your posts

Instagram uses several ranking systems, for the feed, Reels, Stories, Explore, and search. Its head, Adam Mosseri, has pointed to three signals creators should watch:

| Signal | In plain words | How to improve it |
| Watch time | Do people stay? | A clear opening, no slow intro |
| Likes | Do they enjoy it? | One strong idea, made well |
| Sends | Do they share it in messages? | Make something useful or funny for a specific person |

Sends matter especially for reaching people who don't follow you. Before you post, ask: who would somebody send this to, and why?

## Step 1: Choose one subject

People follow accounts they can describe. "Marketing tips" is vague. "Marketing for wedding photographers" is easy to describe and recommend. Choose:

- **Who** you help
- **What** you help them with
- **Your angle:** what you see differently

## Step 2: Fix your profile

A visitor decides in a few seconds.

1. **Name field:** add your main keyword, such as "Sara | Wedding Photographer Lahore". It can help you appear in search.
2. **Bio:** who you help, how, and one reason to believe you.
3. **Link:** one page with one clear next step.
4. **Pinned posts:** your best introduction, your most useful post, and your strongest proof.
5. **Highlights:** prices, reviews, how it works, and questions.

## Step 3: Make original posts

In April 2026, Instagram said it would stop recommending accounts that mostly repost other people's content without real changes, according to [coverage of the update](https://keywordseverywhere.com/news/instagram-algorithm-updates/). Watermarks, borders, and credits don't make a post original. Film your own footage, use your own photos, and share your own view.

## Step 4: Use formats for different jobs

- **Reels** reach new people
- **Carousels** teach, and get saved
- **Stories** build a relationship with people who follow you
- **Lives and broadcast channels** serve your closest followers

A simple structure for a Reel: say who it's for and what they'll get, show it, and then stop. Leave out the greeting.

## Step 5: Write better first lines

| Weak | Stronger |
| Hi guys, today I want to talk about pricing | Your price isn't too high. It's explained badly |
| 5 tips for a better kitchen | Check these before you pay a kitchen deposit |
| New blog post! | We lost two days on this job because of one measurement |

Only promise what the post delivers.

## Step 6: Get found in Instagram search

Use the words your customers use in your name field, captions, on-screen text, and alt text. Say the topic out loud in videos too. Add a few accurate hashtags. Instagram was [reported in December 2025](https://keywordseverywhere.com/news/instagram-algorithm-updates/) to be limiting posts to five, so a long block of tags is no use. If you serve an area, tag the location.

## Step 7: Borrow other people's audiences

This is often the fastest honest way to grow a small account.

1. List 20 accounts your customers follow that don't compete with you.
2. Leave thoughtful comments for a few weeks.
3. Suggest one specific idea for a joint post, where the Collab feature shows it to both audiences.
4. Make it easy: write the outline and do the editing.

## Step 8: Talk to people

Answer comments with real replies, ask new followers a genuine question, and turn good questions into posts. When 200 people care, it's worth more than 20,000 who don't.

## The 90-day Instagram growth plan

| Days | Focus | Target |
| 1 to 7 | Subject, profile, and first 12 ideas | Profile finished |
| 8 to 30 | Three original posts a week | Find your best two topics |
| 31 to 60 | More of those two topics, better openings | More sends and saves per post |
| 61 to 90 | Two collaborations, one clear offer | More profile visits and enquiries |

Not sure how much to post? See [how often to post on Instagram](/blog/how-often-to-post-on-instagram).

## What not to do

- **Buy followers or engagement.** It breaks Instagram's rules, and fake followers don't watch, buy, or send.
- **Follow and unfollow.** It annoys people and can trigger limits.
- **Join engagement groups.** The wrong people's likes teach Instagram the wrong audience.
- **Use giveaways for general prizes.** People come for the prize.
- **Change your subject every month.**

## What to measure

Look at follows from non-followers, sends per post, profile visits, and enquiries. If reach is good but follows are low, fix the profile or the subject. If follows are good but enquiries are low, fix the offer.

Learning it for your own business? Social media is one of the subjects in my [live training](/training).`,
    faqs: [
      { q: 'How can I grow on Instagram fast?', a: 'The quickest honest route is a clear subject, original Reels people send to friends, and joint posts with accounts your customers already follow. Buying followers doesn’t bring real growth.' },
      { q: 'How long does it take to grow on Instagram?', a: 'Give it at least 90 days of steady posting to see what works. Growth is rarely even, and one strong post can matter more than several average ones.' },
      { q: 'What does the Instagram algorithm look for?', a: 'Instagram’s head has highlighted watch time, likes, and sends. It also favours original content in recommendations.' },
      { q: 'Do hashtags still help on Instagram?', a: 'A little, for describing your topic. Use a few accurate ones. Clear keywords in your name, caption, and on-screen text matter more.' },
      { q: 'Is it worth buying Instagram followers?', a: 'No. Fake followers break Instagram’s rules, don’t engage or buy, and make your results harder to understand.' },
    ],
  },
  {
    ...base,
    slug: 'how-many-videos-can-you-upload-to-youtube-a-day',
    title: 'How Many Videos Can You Upload to YouTube a Day?',
    teaser: 'YouTube limits daily uploads but doesn’t publish an exact number. What affects your limit, how to raise it, and how many videos you should post a day.',
    category: 'Marketing',
    readTime: '4 min read',
    content: `YouTube limits how many videos a channel can upload in 24 hours, but it doesn't publish an exact number. The limit covers videos and Shorts, across the app, website, and API, and it varies by country, channel history, and any strikes. If you see "Daily upload limit reached", wait 24 hours and try again.

You'll find articles quoting a fixed number. YouTube's own [help pages](https://support.google.com/youtube/answer/9890437?hl=en) don't confirm one, so don't build a plan around it. Most channels never reach the limit.

## What affects your YouTube upload limit?

| Factor | Effect |
| Channel history | Channels with a good record can get higher limits |
| Verification | Completing ID or video verification can raise access |
| Community Guidelines strikes | Can reduce or stop your uploads |
| Country or region | Limits may be different |
| Where you upload from | App, website, and API count together |

## How to increase your YouTube daily upload limit

1. Open **YouTube Studio**, then **Settings**, **Channel**, and **Feature eligibility**.
2. Verify your phone number to unlock intermediate features.
3. For advanced features, build up channel history, or complete ID or video verification.
4. Follow the Community Guidelines, because strikes can take access away.
5. If you already have advanced features and reach the limit, wait 24 hours.

## Other YouTube upload limits

| Limit | Rule |
| Length without verification | Up to 15 minutes |
| Length with a verified account | Longer than 15 minutes |
| Shorts | Up to 3 minutes, square or vertical |
| Shorts over 1 minute with a copyright claim | Blocked worldwide while the claim is active |

The [three-minute Shorts rule](https://support.google.com/youtube/answer/15424877?hl=en) applies to standard channels for uploads after 15 October 2024.

## How many videos should you upload a day?

What you can upload and what you should upload are different questions. For most businesses, daily long videos aren't realistic or necessary.

| Channel type | Sensible pace |
| Small business, long videos | 1 a week, or 2 a month |
| Small business, Shorts | 2 to 4 a week |
| Full-time creator, Shorts | Up to 1 a day, if quality holds |
| News, clips, or a big back catalogue | Several a day may suit the audience |

These are my suggestions, not YouTube rules. The best pace is the fastest one you can keep without your videos getting worse.

## Is it good to post on YouTube every day?

**Daily posting can help when** you're learning, making simple Shorts, or covering a subject that changes daily. You get more practice and more data.

**It hurts when** you have less time for the topic, title, opening, and edit. Those decide whether people click and stay. Ten rushed videos teach you less than two careful ones you review properly.

## Does uploading several videos a day hurt your channel?

There's no general penalty for it. The real cost is attention. Your videos can compete for the same viewers, and subscribers may ignore notifications. Mass-produced or repetitive videos can also cause problems with monetisation under YouTube's inauthentic content rules.

If you have a batch ready, schedule it across the week.

## How to upload many videos without hitting the limit

1. Upload them in smaller groups over several days, set as private.
2. Schedule each one with its own title, description, and thumbnail.
3. Upload important videos early, in case something goes wrong.
4. Keep a day's gap before a launch.
5. Moving an old library? Start with the videos people still search for.

## A better plan than daily posting

- One long video a week on a question your customers search
- Two or three Shorts, each about one point from it
- One hour a week replying to comments and checking retention

Then improve one thing in each video: the topic, the title, the first 15 seconds, or the pace. For the short videos, see [YouTube Shorts SEO](/blog/youtube-shorts-seo). To reuse clips you already have, see [TikTok to YouTube Shorts](/blog/tiktok-to-youtube-shorts).`,
    faqs: [
      { q: 'How many videos can you upload to YouTube a day?', a: 'YouTube limits uploads in each 24-hour period but doesn’t publish an exact number. It depends on your country, channel history, verification, and strikes, and most channels never reach it.' },
      { q: 'How do I fix "Daily upload limit reached" on YouTube?', a: 'Wait 24 hours and try again. If you don’t have advanced features, completing ID or video verification or building channel history may raise your limit.' },
      { q: 'Do YouTube Shorts count towards the daily upload limit?', a: 'YouTube lists both videos and Shorts among the features with daily limits, so plan as if Shorts count.' },
      { q: 'Is it bad to upload several YouTube videos in one day?', a: 'There’s no general penalty, but your videos may compete for the same viewers. Scheduling them across the week usually gives each a better chance.' },
      { q: 'How often should a small business post on YouTube?', a: 'One useful long video a week, or two a month, plus a few Shorts is realistic. Choose a pace you can keep for at least three months.' },
    ],
  },
  {
    ...base,
    slug: 'youtube-shorts-seo',
    title: 'YouTube Shorts SEO: How to Get Your Shorts Found in Search',
    teaser: 'YouTube Shorts SEO explained: choosing searchable topics, titles, spoken keywords, hashtags, thumbnails, and linking Shorts to long videos. With a checklist.',
    category: 'Marketing',
    readTime: '5 min read',
    content: `YouTube Shorts SEO means helping YouTube and Google understand what your Short is about, so it appears in search as well as in the Shorts feed. The essentials are a topic people search for, a clear title of up to 100 characters, the main phrase spoken and shown on screen early, and a video that answers the question before people swipe away.

## Shorts feed vs search

| | Shorts feed | Search |
| How people find you | YouTube suggests it as they swipe | They type a question |
| What matters most | Do people stop and keep watching? | Does it match and answer the search? |
| Lifespan | Often a burst | Can keep bringing views |
| Best topics | Surprising, entertaining, relatable | How-to, fixes, comparisons |

Most Shorts views come from the feed. But for a business, search views can be worth more, because the person has asked for exactly this. In early 2026, YouTube also added a [Shorts filter to search](https://www.tubefilter.com/?p=190226), which makes it easier for people to look only for short videos.

## Step 1: Choose a topic people search

1. Type your subject into YouTube and note the autocomplete suggestions.
2. Search each one. Are Shorts already appearing? That's a good sign for the format.
3. Choose questions you can answer in under a minute.
4. Skip topics that need detail. Make a long video, and a Short that covers one part.

Good for Shorts: "how to reset a boiler". Poor for Shorts: "how central heating works".

## Step 2: Write a clear title

You have 100 characters, but the start matters most because long titles get cut off. Use the words people type:

- Weak: "You won't believe this trick"
- Better: "How to Bleed a Radiator in 40 Seconds"

One main phrase is enough. A list of keywords looks like spam.

## Step 3: Say it and show it

Say the topic in the first few seconds, and put it on screen as text. This helps viewers know they're in the right place, helps people watching without sound, and gives YouTube clear information through captions. Check automatic captions for mistakes, especially names.

## Step 4: Write a short, useful description

Two or three sentences: what the video shows, who it's for, and any detail that didn't fit. Don't paste a wall of tags.

## Step 5: Use a few hashtags

Two or three specific ones are plenty, such as #plumbingtips. You don't need #Shorts for a video to count as a Short. YouTube decides that from the shape and length: square or vertical, and up to [three minutes](https://support.google.com/youtube/answer/15424877?hl=en).

## Step 6: Keep people watching

Search can bring someone in. Retention decides what happens next.

1. Start with the result or the problem, not a greeting
2. Remove every pause
3. Change the picture when the idea changes
4. Finish as soon as the point is made
5. Use a natural loop if it fits, but don't force it

## Step 7: Connect Shorts to long videos

Use the related video feature to link a Short to a full video on your channel. This gives interested viewers somewhere to go. Make sure the long video continues the same subject.

## How long should a YouTube Short be?

As long as the answer needs. A quick fix might take 20 seconds. A three-step process may take 60. You can go up to three minutes, but Shorts over one minute with an active copyright claim are blocked worldwide, so be careful with music.

## Can YouTube Shorts rank on Google?

Yes. Google can show short videos in its results, particularly for how-to and visual searches. A clear title, spoken answer, and accurate captions help. If the topic matters to your business, put the Short on a page of your website that answers the same question in more detail.

## YouTube Shorts SEO checklist

1. The topic comes from a real search
2. The main phrase is near the start of the title
3. The topic is spoken and shown in the first seconds
4. Captions are correct
5. The description adds something useful
6. Two or three relevant hashtags
7. A related long video is linked
8. Any music is cleared for the length

## What to check afterwards

In YouTube Studio, look at **viewed vs swiped away**, average percentage viewed, and traffic sources. If "YouTube search" brings views, open the search terms and make more videos on the ones that bring customers. If people swipe away early, fix the opening before you touch the title.

Want to use videos you've already made? Read [how to move TikToks to YouTube Shorts](/blog/tiktok-to-youtube-shorts).`,
    faqs: [
      { q: 'What is YouTube Shorts SEO?', a: 'Making a Short easy to understand and find: a searchable topic, clear title, spoken and on-screen keywords, correct captions, and a video that keeps people watching.' },
      { q: 'Do hashtags help YouTube Shorts?', a: 'They add a little context. Two or three specific hashtags are enough, and #Shorts isn’t needed for YouTube to treat a video as a Short.' },
      { q: 'How long can a YouTube Short be?', a: 'Up to three minutes, in a square or vertical shape. Shorts over one minute with an active copyright claim are blocked worldwide.' },
      { q: 'Can YouTube Shorts appear on Google?', a: 'Yes. Google can show short videos in its results, especially for how-to and visual searches.' },
      { q: 'What is the best title length for a YouTube Short?', a: 'The limit is 100 characters, but put the main phrase in the first 40 or so, because longer titles are often cut off on phones.' },
    ],
  },
  {
    ...base,
    slug: 'tiktok-to-youtube-shorts',
    title: 'How to Repost TikTok Videos to YouTube Shorts, Reels, and X',
    teaser: 'Move your own TikTok videos to YouTube Shorts, Instagram, Facebook Reels, and X: how to get a clean copy, avoid music problems, and what to change on each platform.',
    category: 'Marketing',
    readTime: '5 min read',
    content: `To repost a TikTok to YouTube Shorts, use the original video file you filmed or edited, not a copy downloaded from TikTok. Upload it in the YouTube app as a vertical video of up to three minutes, use music you're allowed to use there, and write a new searchable title. The same clean file works for Instagram and Facebook Reels, and for X.

This guide is for videos you own. Downloading somebody else's video and posting it as yours is copyright infringement, and it can get your account penalised.

## The easiest way: keep a clean master

1. Edit your video outside TikTok, in CapCut, Edits, Premiere, or another editor.
2. Export it at 1080 by 1920 with **no music from an app library** and no watermark.
3. Save it in a folder with a clear name.
4. Upload that file to each platform, adding music there.

If you edit inside TikTok, save the video to your phone before you post it. A copy saved after posting usually carries TikTok's watermark.

## What to do if you only have the published TikTok

Look for the original in your phone's gallery, TikTok drafts, or editing app first. If it's gone, you can download your own video from TikTok if saving is switched on, but it'll normally have a watermark. Rebuilding it from the original clips is better than cropping the logo. Be careful with online downloader sites. Many show misleading ads, and some ask for your login. Never give them your password.

## Platform rules side by side

| Platform | Length to plan for | What to change |
| YouTube Shorts | Up to 3 minutes | Searchable title, related video link |
| Instagram Reels | Under 90 seconds is a safe start | Cover image, caption, a few hashtags |
| Facebook Reels | Under 90 seconds is a safe start | Clear caption, local detail |
| X | Short clips work best | An opinion or context in the text |

Limits on Instagram, Facebook, and X vary by account and change, so check in the app before posting something long.

## How to post a TikTok on YouTube Shorts

1. Open the YouTube app and tap **+**.
2. Choose **Short**, or **Upload a video**, and select your clean file.
3. Trim it if you need to, and add sound from YouTube's own library.
4. Write a title with the words people search, up to 100 characters.
5. Set the audience and visibility, then upload.
6. In YouTube Studio, link a related long video if you have one.

A vertical or square video up to three minutes is [treated as a Short](https://support.google.com/youtube/answer/15424877?hl=en). See [YouTube Shorts SEO](/blog/youtube-shorts-seo) for the title and description.

## How to post a TikTok on Instagram and Facebook Reels

1. Open Instagram, tap **+**, and choose **Reel**.
2. Select your clean file and add sound that your account type can use.
3. Choose a cover that looks good in your grid.
4. Write a new caption and add up to five accurate hashtags.
5. To send it to Facebook too, use the sharing option before you post, if your accounts are connected.

Meta's systems favour original content. A visible watermark from another app is widely treated as a sign of recycled content, and it looks careless even when the video is yours.

## How to share a TikTok on X

You have two choices. Upload the file, so it plays in the feed. Or paste the TikTok link, which sends people to TikTok. Upload the file if you want views on X. Use the link if you want TikTok followers.

## The music problem

A song you can use on TikTok isn't automatically cleared for YouTube, Instagram, or an advert. This is the most common way reposts go wrong.

- Export without music and add a track on each platform
- Business accounts often have a smaller choice of music
- Royalty-free music is safer when you use one file everywhere
- Shorts over one minute with an active copyright claim are blocked worldwide

## Do you lose reach by posting the same video everywhere?

The platforms don't share one duplicate list. Posting your own video on several is normal. What hurts is a watermark, the wrong shape, a caption that mentions another app, or an opening that only made sense on the first platform. Leave a day or two between them if you want to learn which works best where.

## What to change each time

1. The opening text on screen
2. The title or caption
3. The music
4. The cover
5. The call to action: "subscribe" on YouTube, "send this to someone" on Instagram

## A weekly routine

Film three videos in one session. Publish each on your main platform first. Two days later, post it on the others. At the end of the month, compare average watch time and enquiries, not only views. For how it all fits together, see the [posting strategy](/blog/social-media-posting-strategy).

If moving files by hand is eating your week, that's a good job for [workflow automation](/services/workflow-automation).`,
    faqs: [
      { q: 'Can I post my TikTok videos on YouTube Shorts?', a: 'Yes, if you own the video and have the right to use the music. Upload the original file without a watermark as a vertical video of up to three minutes.' },
      { q: 'How do I save my TikTok without a watermark?', a: 'Save or export the video before you publish it, or edit it in another app and keep the clean file. Copies saved after posting usually have TikTok’s watermark.' },
      { q: 'Will I get a copyright strike for using TikTok music on YouTube?', a: 'You may get a copyright claim, because music rights are different on each platform. Remove the song and add one from YouTube’s library.' },
      { q: 'Does a TikTok watermark reduce reach on Reels?', a: 'Meta favours original content, and a watermark from another app is widely treated as a sign of recycled video. Upload a clean copy.' },
      { q: 'Should I post the same video on TikTok, Shorts, and Reels?', a: 'Yes, it’s an efficient way to reach different audiences. Change the title, music, cover, and call to action for each one.' },
    ],
  },
  {
    ...base,
    slug: 'linkedin-hacks',
    title: '12 LinkedIn Hacks That Bring Clients, Not Just Likes',
    teaser: 'Twelve practical LinkedIn hacks for profiles, posts, comments, and messages, plus what LinkedIn’s own team says about links and hashtags, and myths to ignore.',
    category: 'LinkedIn',
    readTime: '5 min read',
    content: `The LinkedIn hack that helps most people isn't about the algorithm. It's leaving five thoughtful comments a day on posts your ideal clients read, with a profile that makes clear what you do. Comments put you in front of the right people before your own posts have any reach.

Here are 12 to use, and the myths to forget.

## Profile hacks

### 1. Say who you help in your headline

"Founder at Smith Consulting" tells people nothing. "I help dental clinics fill empty appointments | Founder, Smith Consulting" gives them a reason to click. Your headline follows you into every comment you write. The full setup is in my [LinkedIn profile guide](/blog/how-to-optimise-linkedin-profile).

### 2. Use Featured as your sales page

Pin three things: proof, a useful resource, and one way to contact you. Many profiles leave this empty, or fill it with old posts.

### 3. Write the first two lines of About for a stranger

Only the beginning shows before "see more". Name the problem you solve. Save your life story for later.

## Posting hacks

### 4. Turn client questions into posts

Every question from a client is a post that other clients will recognise. Answer it in 100 to 200 words, and leave out private details.

### 5. Make the first line specific

- Weak: "Let's talk about hiring."
- Better: "I rejected the best CV we received. Here's why."

It has to be true. Fake drama works once.

### 6. Turn steps into a document post

Documents, or carousels, suit checklists and frameworks. Buffer's analysis of over a million posts found carousels earned [about three times the engagement of images](https://buffer.com/resources/linkedin-algorithm/). Put one point on each page.

### 7. Reply to comments

Buffer also looked at 72,000 posts and found replying to comments was linked to around 30% more engagement. It's good manners as well. Try to reply within a day, with more than "thanks".

### 8. Post at a pace you can keep

The same research points to two to five posts a week. Two posts plus daily comments beats five posts and silence.

## Networking hacks

### 9. Build a list of 30 people

Choose 10 possible clients, 10 people who serve the same clients, and 10 respected voices in your field. Visit their profiles each morning and comment when you have something to add. Fifteen minutes is enough.

### 10. Comment like a mini post

"Great insight!" is invisible. Add an example, a polite disagreement, or a useful question. Two or three sentences are enough to show how you think.

### 11. Send a connection request with a reason

**"Hi Sara, your comment on no-show appointments was spot on. I work on the same problem with clinics. Would be good to connect."**

Don't pitch in the first message. A pitch straight after connecting is why people ignore requests.

### 12. Move warm conversations forward

When someone asks a real question, answer it, and then offer one small next step: "I can record a two-minute video on how I'd fix that page. Would that help?" It's useful, and easy to accept.

## What LinkedIn says about links and hashtags

| Topic | What LinkedIn staff told Buffer | What I'd do |
| Links in posts | The focus is on the value in the post itself | Give the main point in the post, then add the link |
| Hashtags | "A nice to have, not a need to have" | Use none to three, only if accurate |
| Who sees posts | Connections and followers first, then wider if people engage | Connect with the people you want to reach |

Posts with links do get less engagement on average in Buffer's data, so don't add one unless people need it. But hiding links in the comments isn't magic either.

## LinkedIn myths to ignore

- **"You must post at 8:03 on Tuesday."** Check when your own audience is active.
- **"Join an engagement pod."** Automatic likes from strangers don't bring clients, and artificial engagement goes against LinkedIn's rules.
- **"Automate everything."** Tools that mass-connect or scrape can get your account restricted.
- **"Every post must go viral."** A post seen by 300 of the right people can bring more work than 30,000 random views.

## A 20-minute daily LinkedIn routine

1. **5 minutes:** reply to comments and messages
2. **10 minutes:** leave five useful comments from your list of 30
3. **5 minutes:** save questions and ideas for posts

Write your two posts for the week in one sitting.

## How to tell if it's working

Each month, count profile views from the right job titles, conversations with possible clients, calls booked, and work won. Likes are pleasant. They don't pay invoices.

If you'd like help deciding what you should be known for, that's where [my consulting](/contact) starts.`,
    faqs: [
      { q: 'What is the best LinkedIn hack?', a: 'Leaving a few thoughtful comments each day on posts your ideal clients read, with a headline that says who you help. It gets you seen before your own posts have much reach.' },
      { q: 'Do links reduce reach on LinkedIn?', a: 'LinkedIn staff told Buffer the focus is the value of the post itself. Posts with links do get less engagement on average, so give the main point in the post and add a link only when it helps.' },
      { q: 'How often should I post on LinkedIn?', a: 'Two to five times a week is a good range, according to Buffer’s analysis. Start with two and spend time replying and commenting.' },
      { q: 'How many hashtags should I use on LinkedIn?', a: 'None to three. A LinkedIn director described them as nice to have, not necessary.' },
      { q: 'Are LinkedIn automation tools safe?', a: 'Tools that mass-connect, scrape profiles, or fake engagement break LinkedIn’s rules and can get your account restricted. Scheduling your own posts is fine.' },
    ],
  },
]
