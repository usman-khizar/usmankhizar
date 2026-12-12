import type { ServicePageData } from '../service-pages'

// AI and marketing automation pages. Facts checked on 11 December 2026: WhatsApp Business Messaging Policy
// (business.whatsapp.com/policy), HighLevel WhatsApp billing guide (155000001428), HighLevel workflow docs (155000002445),
// HighLevel email sender requirements (155000001634).
// Keep every claim true: no invented results, clients, or prices.

export const automationPages: ServicePageData[] = [
  {
    slug: 'ai-chatbots',
    name: 'AI Chatbot Development',
    title: 'AI Chatbot Development for Websites and WhatsApp',
    description: 'AI chatbot developer for small businesses: a chatbot trained on your services that answers questions, qualifies leads, books calls, and hands over to your team, on your website, WhatsApp, or Instagram.',
    eyebrow: 'AI Chatbots',
    h1: 'AI Chatbots That Answer Questions and Turn Visitors Into Leads',
    heroText: 'I build custom AI chatbots for business websites and messaging apps, trained on your real answers and connected to your calendar and CRM.',
    cta: 'Build My Chatbot',
    whatHeading: 'What is an AI chatbot for business?',
    what: [
      'An AI chatbot is a chat assistant that understands questions written in everyday language and replies using your business information. Unlike an old button-based chatbot, it doesn’t need the visitor to pick from a menu. It can answer, ask a follow-up question, collect contact details, and offer a booking.',
      'A chatbot developer does more than pick a tool. The work is deciding what the bot should know, what it should never say, which questions it asks, and what happens to the lead afterwards.',
    ],
    forYou: [
      'Visitors read your pricing page and leave without asking',
      'You get messages at night and reply in the morning',
      'Your current chatbot only offers buttons and frustrates people',
      'You want leads from chat to land in your CRM with context',
    ],
    includedHeading: 'What the AI chatbot build includes',
    includedIntro: 'Built for one main goal, usually a qualified enquiry or a booking.',
    included: [
      { title: 'Training content', body: 'Services, prices you are happy to share, service areas, and policies, written for the bot.' },
      { title: 'Qualifying questions', body: 'Two or three questions that tell your team whether the lead is a good fit.' },
      { title: 'Booking and capture', body: 'Calendar booking or contact capture at the right moment, not on the first message.' },
      { title: 'Channels', body: 'Your website, WhatsApp, Facebook Messenger, Instagram, or SMS, from one set of answers.' },
      { title: 'Handover', body: 'A person takes over with the full chat history when needed.' },
      { title: 'CRM record', body: 'Each lead saved with a summary, source, and the answers it gave.' },
    ],
    process: [
      { title: 'Collect questions', body: 'From your inbox, calls, and sales team, ranked by how often they come up.' },
      { title: 'Write answers', body: 'Short, correct, and approved by you.' },
      { title: 'Build and test', body: 'I try to confuse it, trick it, and push it off topic.' },
      { title: 'Review chats', body: 'We read real conversations and improve the weak answers.' },
    ],
    body: `## Rule-based chatbot or AI chatbot?

| | Rule-based | AI chatbot |
| How visitors use it | Click buttons | Type normally |
| Handles unexpected questions | No | Yes, within its training |
| Risk of wrong answers | Very low | Low if it is set up carefully |
| Best for | Fixed choices, such as picking a service | Questions, advice on fit, booking |

Many good bots mix the two: AI to understand the question, buttons for important choices such as picking a time.

## Signs of a poor chatbot

- It asks for your email before answering anything
- It says “I didn’t understand that” to normal questions
- It invents a price or policy
- It never offers a person
- Nobody reads the conversations

Every one of these is a setup decision, not a limit of AI.

## Where the chatbot should live

Put it where people already ask questions. For a local service business, that might be WhatsApp. For a software company, it is usually the website. For a shop, it might be Instagram messages. I build the answers once and connect the channels you need, so customers get the same information wherever they ask. For messaging apps, see [WhatsApp automation](/services/whatsapp-automation). For support rather than sales, see [AI customer support](/services/ai-customer-support).`,
    related: [
      { label: 'WhatsApp automation', href: '/services/whatsapp-automation' },
      { label: 'AI customer support', href: '/services/ai-customer-support' },
      { label: 'GoHighLevel AI', href: '/services/gohighlevel-ai' },
    ],
    faqs: [
      { q: 'How much does it cost to build an AI chatbot?', a: 'It depends on the channels, integrations, and how much content needs writing. You get a fixed quote first. Running costs are usually a monthly platform fee or AI usage charges.' },
      { q: 'Can an AI chatbot book appointments?', a: 'Yes. When it is connected to your calendar, it can offer real times, book the slot, and send a confirmation.' },
      { q: 'Will the chatbot make things up?', a: 'It can if the setup is loose. I limit it to your approved information, tell it to admit when it doesn’t know, and review conversations regularly.' },
      { q: 'Which platform do you build chatbots on?', a: 'I choose based on where your leads go. If you use GoHighLevel, its Conversation AI may be enough. Otherwise I use a chat tool that connects to your CRM.' },
    ],
  },
  {
    slug: 'whatsapp-automation',
    name: 'WhatsApp Automation',
    title: 'WhatsApp Business Automation and API Setup',
    description: 'WhatsApp automation for business: WhatsApp Business API setup, approved message templates, AI replies, booking, follow-up, and CRM integration, built within WhatsApp’s messaging rules.',
    eyebrow: 'WhatsApp Automation',
    h1: 'WhatsApp Automation That Follows the Rules and Your CRM',
    heroText: 'I set up WhatsApp Business automation so enquiries get a quick reply, bookings happen in the chat, and every conversation is saved in your CRM.',
    cta: 'Automate My WhatsApp',
    whatHeading: 'Can you automate WhatsApp for business?',
    what: [
      'Yes, through the WhatsApp Business Platform, often called the WhatsApp Business API. It lets your CRM or chatbot send and receive WhatsApp messages automatically: instant replies, booking, reminders, and follow-up. The free WhatsApp Business app on your phone has only basic away messages and quick replies.',
      'WhatsApp has firm rules. Customers have to agree to hear from you, and messages sent more than 24 hours after a customer’s last message must use templates that Meta approves. Good automation is designed around those rules from the start.',
    ],
    forYou: [
      'Your customers prefer WhatsApp to email or phone calls',
      'Your team answers WhatsApp from personal phones',
      'Chats are lost when a staff member leaves',
      'You want reminders and follow-ups sent on WhatsApp',
    ],
    includedHeading: 'What WhatsApp automation setup includes',
    includedIntro: 'From the business account to the first automated conversation.',
    included: [
      { title: 'WhatsApp Business API setup', body: 'Your number connected through a provider or your CRM, with your business profile.' },
      { title: 'Message templates', body: 'Reminders, updates, and follow-ups written and submitted for approval.' },
      { title: 'Instant replies', body: 'A useful first reply and an AI assistant for common questions.' },
      { title: 'Booking in chat', body: 'Customers choose a time without leaving WhatsApp.' },
      { title: 'Shared inbox', body: 'Your team replies from one place, with history and notes.' },
      { title: 'Opt-in and opt-out', body: 'Clear consent when numbers are collected, and an easy way to stop messages.' },
    ],
    process: [
      { title: 'Check the number', body: 'Whether your current number can move to the API, and what that changes.' },
      { title: 'Map conversations', body: 'Which chats are automated and which need a person.' },
      { title: 'Build', body: 'Templates, replies, booking, and CRM connection.' },
      { title: 'Test and launch', body: 'Real conversations on several phones before your customers see it.' },
    ],
    body: `## WhatsApp’s rules in plain words

These come from the [WhatsApp Business Messaging Policy](https://business.whatsapp.com/policy), checked on 11 December 2026.

- **Opt-in:** you may message someone only if they gave you their number and agreed to receive messages from you.
- **The 24-hour window:** after a customer messages you, you can reply freely for 24 hours. The window resets with each new message.
- **After 24 hours:** you can send only approved message templates.
- **Automation is allowed** inside the window, but people must be able to reach a human when they need one.

Break these rules and your number can be restricted. So I don’t build bulk broadcast campaigns to lists that never opted in.

## What WhatsApp automation costs

WhatsApp charges per message for most templates, and prices vary by country. HighLevel’s WhatsApp guide notes a change from 1 October 2026: service messages are now charged too, after the first 1,000 per phone number each month. Your provider may add its own fee. In GoHighLevel, the WhatsApp integration is listed at $10 a month per sub-account, plus usage.

## Business app or API?

| | WhatsApp Business app | WhatsApp Business Platform (API) |
| Cost | Free | Per-message charges plus a provider |
| Users | One phone and linked devices | A whole team through a shared inbox |
| Automation | Greeting, away, and quick replies | Full automation, AI, and CRM sync |
| Best for | A sole trader | A business with a team and real volume |

Moving a number to the API changes how it works on your phone, so we plan that step carefully. If you sell in markets where WhatsApp is the normal way to talk to businesses, such as Pakistan, the UAE, or the UK, it is often the channel worth automating first.`,
    related: [
      { label: 'AI chatbots', href: '/services/ai-chatbots' },
      { label: 'GoHighLevel integration', href: '/services/gohighlevel-integration' },
      { label: 'Email and SMS marketing', href: '/services/email-sms-marketing' },
    ],
    faqs: [
      { q: 'Is WhatsApp automation allowed?', a: 'Yes, through the WhatsApp Business Platform, as long as you follow its rules: opt-in, the 24-hour window, approved templates outside it, and access to a person when needed.' },
      { q: 'Can I send bulk messages on WhatsApp?', a: 'Only to people who agreed to hear from you, and only with approved templates outside the 24-hour window. Sending to bought or scraped lists breaks the rules and risks your number.' },
      { q: 'Does GoHighLevel support WhatsApp?', a: 'Yes. HighLevel offers a WhatsApp integration as an add-on per sub-account, with message charges on top.' },
      { q: 'Can I keep my current WhatsApp number?', a: 'Often, yes, but a number used on the API can’t be used in the normal app at the same time in the same way. We check your options before moving it.' },
    ],
  },
  {
    slug: 'ai-lead-generation',
    name: 'AI Lead Generation',
    title: 'AI Lead Generation Systems for Small Businesses',
    description: 'AI lead generation that fixes the whole system: capture, instant response, qualification, database reactivation, and booking, using AI where it helps and simple automation where it doesn’t.',
    eyebrow: 'AI Lead Generation',
    h1: 'AI Lead Generation: More Booked Calls From the Leads You Already Get',
    heroText: 'Before buying more traffic, I use AI and automation to answer every enquiry fast, qualify it, follow up properly, and reconnect with old leads who agreed to hear from you.',
    cta: 'Plan My Lead System',
    whatHeading: 'What is AI lead generation?',
    what: [
      'AI lead generation uses AI tools to find, attract, engage, or qualify potential customers. That includes research for outbound prospecting, chatbots that capture enquiries, AI replies within minutes, and messages that bring old leads back.',
      'Most businesses don’t have a lead shortage first. They have a leak: slow replies, no follow-up, and a database nobody contacts. I fix the leak before spending more on ads, because new leads go into the same system.',
    ],
    forYou: [
      'You pay for ads and many leads never hear back',
      'You have hundreds or thousands of old enquiries in a CRM or spreadsheet',
      'Your team can’t tell good leads from bad ones quickly',
      'You want to understand where AI actually helps',
    ],
    includedHeading: 'Parts of an AI lead generation system',
    includedIntro: 'Choose the parts that fix your biggest leak.',
    included: [
      { title: 'Capture', body: 'Forms, chat, calls, and messages all creating a contact with the source attached.' },
      { title: 'Speed to lead', body: 'A personal reply within minutes, with AI answering the first question.' },
      { title: 'AI qualification', body: 'A short conversation that checks fit and urgency before a sales call.' },
      { title: 'Database reactivation', body: 'A respectful message to past enquiries who agreed to contact.' },
      { title: 'Booking', body: 'Qualified leads offered a time straight away.' },
      { title: 'Reporting', body: 'Leads, replies, bookings, and sales by source, so you can see what to grow.' },
    ],
    process: [
      { title: 'Find the leak', body: 'We trace recent leads and see where they went quiet.' },
      { title: 'Fix the fastest win', body: 'Usually response time or follow-up, before anything new.' },
      { title: 'Add AI carefully', body: 'Where it saves time or replies faster, with a person checking.' },
      { title: 'Then add volume', body: 'Ads, content, or outreach once the system can handle more leads.' },
    ],
    body: `## Where AI helps in lead generation, and where it doesn’t

| Helps | Doesn’t replace |
| Replying to a new enquiry within minutes | A clear offer people want |
| Researching prospects before outreach | A good list of the right companies |
| Sorting replies by intent | Your judgement on which deal matters |
| Drafting follow-up messages | Real proof such as reviews and case studies |
| Summarising calls for the CRM | The sales conversation itself |

## Database reactivation, done properly

Old leads are often the cheapest source of new business, because they already know you. A simple reactivation message is short, honest, and easy to answer:

“Hi Ahmed, you asked about kitchen fitting with us last year. Are you still planning the project, or should I close your file?”

That is an example, not a script for everyone. It works because it is specific, gives an easy yes or no, and respects the person’s time. AI can then handle the replies, book interested people, and mark the rest.

Only message people who agreed to hear from you. Check the consent you hold before any campaign, especially for text and WhatsApp.

## Related systems

- [AI follow-up system](/services/ai-follow-up-system) for leads that go quiet
- [AI SDR](/services/ai-sdr) for business-to-business prospecting
- [Lead generation funnel](/services/lead-generation-funnel) for the page and offer that bring leads in`,
    related: [
      { label: 'AI follow-up system', href: '/services/ai-follow-up-system' },
      { label: 'Lead generation funnel', href: '/services/lead-generation-funnel' },
      { label: 'AI SDR', href: '/services/ai-sdr' },
    ],
    faqs: [
      { q: 'Can AI generate leads for my business?', a: 'AI can help find prospects, reply faster, qualify enquiries, and follow up. It still needs a clear offer, a good audience, and a working sales process behind it.' },
      { q: 'What is database reactivation?', a: 'It means contacting past leads or customers who agreed to hear from you, to see if they are now ready to buy. It often finds business without new ad spend.' },
      { q: 'Is AI lead generation good for real estate?', a: 'Yes, especially for fast replies to portal enquiries, qualifying buyers and sellers, and following up for months. Check local rules on texting and calling first.' },
      { q: 'How quickly will I see results?', a: 'Fixing reply speed and follow-up can show changes in the first weeks, because it acts on leads you already have. I don’t promise lead numbers.' },
    ],
  },
  {
    slug: 'ai-follow-up-system',
    name: 'AI Follow-Up System',
    title: 'AI Follow-Up System for Leads, Quotes, and No-Shows',
    description: 'An AI follow-up system that chases new leads, open quotes, and missed appointments by email, SMS, and WhatsApp, reads replies, and stops the moment someone responds.',
    eyebrow: 'AI Follow-Up',
    h1: 'AI Follow-Up System: Chase Every Lead and Quote, Without Nagging',
    heroText: 'I build follow-up that keeps going when your team forgets: new leads, quotes waiting for a decision, and no-shows, with AI reading replies and passing warm ones to you.',
    cta: 'Fix My Follow-Up',
    whatHeading: 'What is an AI follow-up system?',
    what: [
      'An AI follow-up system sends timely messages to people who haven’t replied, booked, or decided, and understands their answers. A reply like “next month” becomes a reminder in four weeks. “Too expensive” goes to a person. “Stop” ends all messages straight away.',
      'Plain automation can send the messages. The AI part is reading replies and choosing the next step, which is where most follow-up sequences break today.',
    ],
    forYou: [
      'You send quotes and rarely hear back',
      'Leads get one follow-up, then nothing',
      'Replies sit in an inbox nobody checks',
      'People who miss appointments are never contacted again',
    ],
    includedHeading: 'Follow-up sequences I build',
    includedIntro: 'Each one has a start, a stop, and someone responsible.',
    included: [
      { title: 'New lead follow-up', body: 'Several helpful touches across the first days, by the channel the lead used.' },
      { title: 'Quote follow-up', body: 'A check-in, an answer to common worries, and a clear final message.' },
      { title: 'No-show recovery', body: 'A same-day message with an easy rebooking link.' },
      { title: 'AI reply handling', body: 'Replies sorted into interested, later, objection, or stop, with the right next step.' },
      { title: 'Long-term nurture', body: 'Occasional, useful messages for people who said “not yet”.' },
      { title: 'Team alerts', body: 'A notification when a lead becomes warm, with the conversation attached.' },
    ],
    process: [
      { title: 'Count the gaps', body: 'How many leads, quotes, and no-shows got no follow-up last month.' },
      { title: 'Write the messages', body: 'Short, human, and approved by you.' },
      { title: 'Build the rules', body: 'Timing, channels, stop conditions, and reply handling.' },
      { title: 'Review replies', body: 'We check how the AI sorted replies and correct it.' },
    ],
    body: `## A sample quote follow-up

This is an example of timing and tone. Your sequence should match your sales cycle.

| When | Message idea |
| Day 1 | Confirm the quote arrived and offer to answer questions |
| Day 3 | Answer the most common question people ask about this kind of quote |
| Day 7 | Share a short example of similar work, or a review |
| Day 14 | Ask directly whether to keep the quote open or close it |

The last message often gets the most replies, because it is easy to answer. If the answer is no, you have learned something too.

## Follow-up without becoming annoying

- **Stop on any reply.** A person decides the next step.
- **Change the angle.** Every message should add something new, not repeat “just checking in”.
- **Respect quiet hours.** No texts late at night in the customer’s time zone.
- **Keep it easy to leave.** Every channel needs a clear opt-out that works.
- **Have an end.** After the last message, move them to occasional nurture or close the file.

## Which channel for follow-up?

Use the channel the person used to contact you, then add one more with their permission. Email suits quotes and detail. SMS suits short reminders. [WhatsApp](/services/whatsapp-automation) suits markets where people expect it. A phone call from a person still beats all of them for a large quote. If you use GoHighLevel, I build this inside your [workflows](/services/gohighlevel-automation).`,
    related: [
      { label: 'GoHighLevel automation', href: '/services/gohighlevel-automation' },
      { label: 'Email and SMS marketing', href: '/services/email-sms-marketing' },
      { label: 'AI lead generation', href: '/services/ai-lead-generation' },
    ],
    faqs: [
      { q: 'How many follow-ups should I send?', a: 'Enough to give people a fair chance to reply, usually several over a couple of weeks, each adding something useful. Stop the moment they respond or opt out.' },
      { q: 'Can AI reply to my leads for me?', a: 'It can handle simple replies, such as answering a question or offering a booking. Price talks and complaints should go to a person.' },
      { q: 'What tools do you use for follow-up?', a: 'Usually your existing CRM, such as GoHighLevel or HubSpot, with AI added for reading replies. I avoid adding new tools unless they are needed.' },
      { q: 'Will this work for a service business?', a: 'Yes. Quote follow-up and no-show recovery suit trades, clinics, consultants, and agencies especially well.' },
    ],
  },
  {
    slug: 'workflow-automation',
    name: 'Workflow Automation Services',
    title: 'Workflow Automation Services for Small Businesses',
    description: 'Workflow automation services: find repetitive tasks, choose the right platform (n8n, Make, Zapier, or your CRM), and build documented automations with error handling and alerts.',
    eyebrow: 'Workflow Automation',
    h1: 'Workflow Automation That Removes the Copy-and-Paste Work',
    heroText: 'I find the repetitive tasks that eat your team’s week, choose the right tool for each, and build automations that tell someone when they fail.',
    cta: 'Find My Automations',
    whatHeading: 'What is workflow automation?',
    what: [
      'Workflow automation means software does a series of steps that a person used to do by hand. A trigger, such as a new order or a signed form, starts it. Then actions run: create a record, send a message, update a spreadsheet, or alert a team member.',
      'The best candidates are tasks that happen often, follow clear rules, and are boring. The worst are tasks that change every time or need judgement. Automating a messy process just makes the mess faster.',
    ],
    forYou: [
      'Someone copies data between apps every day',
      'The same steps happen for every new client or order',
      'Mistakes come from manual typing',
      'You have automations nobody understands or maintains',
    ],
    includedHeading: 'What the workflow automation service includes',
    includedIntro: 'Process first, tools second.',
    included: [
      { title: 'Process audit', body: 'A list of repeat tasks with time spent, frequency, and error risk.' },
      { title: 'Priority list', body: 'The automations ranked by time saved against effort.' },
      { title: 'Platform choice', body: 'n8n, Make, Zapier, or your CRM’s own tools, chosen per job.' },
      { title: 'Build', body: 'Clean steps, clear names, and data checked as it moves.' },
      { title: 'Error handling', body: 'Retries, alerts, and a safe path when an app is down.' },
      { title: 'Documentation', body: 'What each automation does, what it touches, and how to switch it off.' },
    ],
    process: [
      { title: 'Watch the work', body: 'We walk through the task as your team does it today.' },
      { title: 'Simplify', body: 'Remove steps that shouldn’t exist before automating the rest.' },
      { title: 'Build and test', body: 'With real examples, including the odd ones.' },
      { title: 'Hand over', body: 'Your team knows what it does and who to call when it stops.' },
    ],
    body: `## Examples of workflow automation

- A website form creates a CRM contact, assigns an owner, and sends a welcome email
- A signed proposal creates a project, an invoice, and a kickoff booking link
- A new order updates stock, notifies the warehouse, and asks for a review later
- A weekly report collects numbers from several tools into one email
- A support email is sorted by topic and sent to the right person

## n8n, Make, or Zapier?

| | Zapier | Make | n8n |
| Billing unit | Tasks | Credits | Workflow executions |
| Easiest to learn | Yes | Medium | Medium to hard |
| Complex logic | Possible | Strong | Strong, plus code |
| Self-hosting | No | No | Yes, free Community edition |
| Choose it when | Simple links between popular apps | Visual, multi-step scenarios | High volume, custom code, or data control |

Published plans on 11 December 2026: [Zapier](/services/zapier-automation) starts at $19.99 a month for 750 tasks, [n8n](/services/n8n-automation) cloud starts at €20 a month billed yearly for 2,500 executions, and [Make](/services/make-automation) bills in credits. Check current prices before choosing.

## Automations fail quietly

The real cost of automation isn’t building it. It is the day an app changes its login and nothing happens for three weeks. Every automation I build has an owner, an alert on failure, and a simple test you can run. If your team can’t tell whether it is working, it isn’t finished.`,
    related: [
      { label: 'n8n automation', href: '/services/n8n-automation' },
      { label: 'Make automation', href: '/services/make-automation' },
      { label: 'Zapier automation', href: '/services/zapier-automation' },
      { label: 'AI automation services', href: '/services/ai-automation' },
    ],
    faqs: [
      { q: 'What tasks should I automate first?', a: 'Tasks that happen often, follow the same rules every time, and cause problems when they are forgotten. Lead handling and client onboarding are common starting points.' },
      { q: 'Which is better, Zapier, Make, or n8n?', a: 'None is best for everything. Zapier is simplest, Make handles complex visual scenarios well, and n8n suits high volume, code, and self-hosting.' },
      { q: 'Can you fix automations someone else built?', a: 'Yes. I document them first, then repair, simplify, or rebuild the ones that keep failing.' },
      { q: 'Will automation replace my staff?', a: 'It usually removes tasks, not jobs. Most teams use the time for customers and work that needs judgement.' },
    ],
  },
  {
    slug: 'marketing-automation',
    name: 'Marketing Automation Services',
    title: 'Marketing Automation Services and Setup',
    description: 'Marketing automation services for small businesses: contact tagging, lead scoring, nurture sequences, segmentation, and reporting across email, SMS, and your CRM, built around your buyer journey.',
    eyebrow: 'Marketing Automation',
    h1: 'Marketing Automation Built Around How Your Customers Buy',
    heroText: 'I set up marketing automation that sends the right message at the right stage: welcome, nurture, offer, onboarding, and win-back, with reporting that shows what led to sales.',
    cta: 'Plan My Automation',
    whatHeading: 'What is marketing automation?',
    what: [
      'Marketing automation uses software to send marketing messages and update customer records based on what people do. Someone downloads a guide, visits a pricing page, or goes quiet for 60 days, and the system responds with a message or a task for your team.',
      'Done well, it feels personal because it reacts to real behaviour. Done badly, it is a newsletter on a timer. The difference is segmentation, timing, and content worth receiving.',
    ],
    forYou: [
      'Everyone on your list gets the same email',
      'You collect leads but don’t nurture them',
      'You can’t see which campaigns lead to sales',
      'You own a marketing platform and use a tenth of it',
    ],
    includedHeading: 'What marketing automation setup includes',
    includedIntro: 'Mapped to your buyer’s journey, from first contact to repeat purchase.',
    included: [
      { title: 'Buyer journey map', body: 'The stages your customers go through and what they need at each.' },
      { title: 'Tags and segments', body: 'A tidy system for interests, stage, and source.' },
      { title: 'Lead scoring', body: 'Simple points for actions that show buying intent, so sales calls the right people.' },
      { title: 'Nurture sequences', body: 'Welcome, education, and offer emails based on interest.' },
      { title: 'Customer messages', body: 'Onboarding, review requests, referrals, and win-back.' },
      { title: 'Attribution', body: 'Sources and campaigns tracked through to booked calls and revenue.' },
    ],
    process: [
      { title: 'Map', body: 'We draw the journey and mark where people drop out.' },
      { title: 'Clean', body: 'Tags, lists, and fields tidied before building.' },
      { title: 'Build', body: 'Sequences, scoring, and alerts, one stage at a time.' },
      { title: 'Measure', body: 'Monthly review of opens, replies, bookings, and revenue by sequence.' },
    ],
    body: `## Marketing automation examples by stage

| Stage | Trigger | Automation |
| Interest | Downloads a guide | Short welcome series on the guide’s topic |
| Consideration | Visits pricing twice | Alert sales, or send a comparison or case study |
| Decision | Books a call | Reminders and a short prep email |
| Customer | Pays | Onboarding steps and a check-in |
| Advocate | Gives a high rating | Review and referral request |
| Lapsed | No activity for months | Win-back message, then clean the list |

## Keep lead scoring simple

Lead scoring adds points for actions that suggest buying intent and removes them for signs of a poor fit. Most small businesses only need a few rules. For example: visited pricing, opened several emails, booked a call, works in the right industry. If your sales team ignores the score, it is too complicated or it is wrong.

## Which platform?

You don’t always need a new tool. GoHighLevel, HubSpot, ActiveCampaign, Mailchimp, and Klaviyo all automate marketing. I work with what you have unless it is truly holding you back. If you are choosing, [GoHighLevel](/services/gohighlevel-expert) suits service businesses that want CRM, booking, and messaging together. Email-first shops often prefer a dedicated email platform.

For the message side, see [email and SMS marketing](/services/email-sms-marketing). For the systems that join tools together, see [workflow automation](/services/workflow-automation).`,
    related: [
      { label: 'Email and SMS marketing', href: '/services/email-sms-marketing' },
      { label: 'CRM automation', href: '/services/crm-automation' },
      { label: 'AI automation services', href: '/services/ai-automation' },
    ],
    faqs: [
      { q: 'What is the difference between marketing automation and CRM automation?', a: 'Marketing automation focuses on messages to leads and customers. CRM automation focuses on records, tasks, and the sales pipeline. Most businesses need both, and they share the same data.' },
      { q: 'Is marketing automation worth it for a small business?', a: 'Yes, if you have a steady flow of leads or customers and a clear offer. Start with welcome, follow-up, and review requests before anything advanced.' },
      { q: 'Do I need lead scoring?', a: 'Only if you have more leads than your team can call. Otherwise, fast follow-up for everyone is better than a score.' },
      { q: 'Which marketing automation tools do you use?', a: 'GoHighLevel, HubSpot, ActiveCampaign, Mailchimp, and Klaviyo are common. I also connect tools with n8n, Make, or Zapier.' },
    ],
  },
  {
    slug: 'email-sms-marketing',
    name: 'Email and SMS Marketing',
    title: 'Email and SMS Marketing Automation Services',
    description: 'Email and SMS marketing services: deliverability setup, sequences, campaigns, copywriting, consent, and reporting, so your messages reach inboxes and phones and lead to replies.',
    eyebrow: 'Email and SMS Marketing',
    h1: 'Email and SMS Marketing That Reaches People and Gets Replies',
    heroText: 'I set up email and text message marketing properly: authenticated domains, consent, useful sequences, and copy people actually read, connected to your CRM.',
    cta: 'Improve My Email and SMS',
    whatHeading: 'Why use email and SMS together?',
    what: [
      'Email is good for detail: offers, guides, stories, and anything people want to read later. SMS is good for short, timely messages: reminders, confirmations, and quick questions. Used together, each does the job it is best at.',
      'Both depend on permission and delivery. A great email in the spam folder does nothing, and a text sent without consent can break the law. I set up those foundations before writing the first campaign.',
    ],
    forYou: [
      'Your open rates have dropped, or emails land in spam',
      'You have a list but rarely send anything',
      'You want reminders and confirmations by text',
      'Your messages get few replies or clicks',
    ],
    includedHeading: 'What email and SMS marketing includes',
    includedIntro: 'Setup, sequences, and campaigns, with copy written for you.',
    included: [
      { title: 'Deliverability setup', body: 'A sending domain with SPF, DKIM, and DMARC, and easy unsubscribe.' },
      { title: 'SMS compliance', body: 'Consent wording, opt-out handling, and A2P 10DLC registration for US texting.' },
      { title: 'Automated sequences', body: 'Welcome, nurture, reminders, and win-back, triggered by real events.' },
      { title: 'Campaigns', body: 'Planned sends for offers, news, and seasonal moments.' },
      { title: 'Copywriting', body: 'Subject lines, emails, and texts written in your voice.' },
      { title: 'List health', body: 'Inactive contacts, bounces, and complaints managed so your sending reputation stays healthy.' },
    ],
    process: [
      { title: 'Check delivery', body: 'Domain records, past results, and list quality.' },
      { title: 'Fix foundations', body: 'Authentication, consent, and list clean-up first.' },
      { title: 'Build sequences', body: 'The automatic messages that work every day.' },
      { title: 'Plan campaigns', body: 'A simple calendar you can keep up.' },
    ],
    body: `## Email deliverability basics for 2026

Google and Yahoo set clear rules for bulk senders in 2024, and HighLevel’s help centre summarises them well:

- Send from your own domain, not a Gmail or Yahoo address
- Set up SPF and DKIM, and add a DMARC record
- Keep the “From” address on the same domain you send from
- Include a one-click unsubscribe and honour it
- Keep your spam complaint rate below 0.3%

([HighLevel: meeting Google and Yahoo’s sender requirements](https://help.gohighlevel.com/support/solutions/articles/155000001634))

## Email or SMS? Pick by message

| Message | Best channel |
| Appointment reminder | SMS |
| Detailed offer or guide | Email |
| Quote follow-up | Email, then SMS if they agreed |
| Missed call reply | SMS |
| Newsletter | Email |
| Flash sale with a deadline | Both, to people who opted in to each |

## Texting rules to know

In the United States, business texting from local numbers needs A2P 10DLC registration, and consent must match the type of messages you send. Every text should identify your business and offer a way to stop, such as replying STOP. Other countries have their own rules, so check where your customers live.

## Copy that gets replies

Write like one person talking to another. Ask a real question. Keep one call to action. Send less often but make each message worth opening. A reply is worth more than an open, because it starts a conversation and tells inbox providers people want your mail.`,
    related: [
      { label: 'Marketing automation', href: '/services/marketing-automation' },
      { label: 'AI follow-up system', href: '/services/ai-follow-up-system' },
      { label: 'GoHighLevel setup', href: '/services/gohighlevel-setup' },
    ],
    faqs: [
      { q: 'Why are my emails going to spam?', a: 'Common causes are missing SPF, DKIM, or DMARC records, sending from a free email address, old or bought lists, and high complaint rates. Fixing the domain setup and list quality usually comes first.' },
      { q: 'Do I need permission to send marketing texts?', a: 'Yes. In most places, marketing texts need clear consent, and every message must offer a way to opt out. In the United States, A2P 10DLC registration is also expected for local numbers.' },
      { q: 'How often should I email my list?', a: 'As often as you have something useful to say and can keep up. A steady rhythm, such as every week or two, works better than bursts and long silences.' },
      { q: 'Which email and SMS platform do you use?', a: 'Often GoHighLevel, because email, SMS, and CRM sit together. I also work with Mailchimp, Klaviyo, ActiveCampaign, and HubSpot.' },
    ],
  },
]
