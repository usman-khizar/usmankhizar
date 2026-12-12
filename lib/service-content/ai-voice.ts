import type { ServicePageData } from '../service-pages'

// AI voice and call pages. Prices and features checked on 11 December 2026 on vapi.ai/pricing, docs.vapi.ai,
// retellai.com/pricing, docs.retellai.com, and HighLevel's AI pricing article (155000006652).
// Keep every claim true: no invented results, clients, or prices.

export const voicePages: ServicePageData[] = [
  {
    slug: 'ai-voice-agents',
    name: 'AI Voice Agent Development',
    title: 'AI Voice Agents for Business: Design and Setup',
    description: 'AI voice agent service for small businesses: call flow design, knowledge base, calendar booking, CRM updates, and human handoff, built on Vapi, Retell AI, or GoHighLevel Voice AI.',
    eyebrow: 'AI Voice Agents',
    h1: 'AI Voice Agents That Answer, Qualify, and Book',
    heroText: 'I design and set up AI voice agents for real phone calls: what they say, what they look up, when they book, and when they pass the caller to a person.',
    cta: 'Plan My Voice Agent',
    whatHeading: 'What is an AI voice agent?',
    what: [
      'An AI voice agent is software that holds a spoken phone conversation. It turns the caller’s speech into text, uses a language model to decide what to say, and speaks the reply in a natural voice. It can also do things during the call, such as check a calendar or update a CRM.',
      'That makes it different from an old phone menu. Callers speak normally instead of pressing 1 for sales. It is also different from a person: it follows its instructions and its data, so a vague brief produces a vague agent.',
    ],
    forYou: [
      'You miss calls while you are with customers',
      'Your team spends hours on the same short calls',
      'Leads need a call back faster than you can manage',
      'You want to test one call type before committing to more',
    ],
    includedHeading: 'What an AI voice agent setup includes',
    includedIntro: 'The voice is the easy part. These are the parts that decide whether callers trust it.',
    included: [
      { title: 'Conversation flow', body: 'The opening line, the questions, the order, and what to do when a caller goes off topic.' },
      { title: 'Knowledge base', body: 'Your services, hours, prices, and policies in short, accurate answers.' },
      { title: 'Live actions', body: 'Checking availability, booking, sending a text, or looking up an order during the call.' },
      { title: 'CRM record', body: 'A contact, summary, and outcome saved after each call.' },
      { title: 'Human handoff', body: 'A transfer or call-back for urgent, upset, or unusual callers.' },
      { title: 'Test calls', body: 'Accents, background noise, interruptions, silence, and awkward questions.' },
    ],
    process: [
      { title: 'Pick one call type', body: 'We choose a call that is frequent, predictable, and worth answering.' },
      { title: 'Write the call', body: 'I script the flow from how your team handles it today.' },
      { title: 'Build and test', body: 'I connect the number, calendar, and CRM, then try to break it.' },
      { title: 'Launch gradually', body: 'Start with overflow or after-hours calls and listen to the recordings.' },
    ],
    body: `## Which AI voice job do you need?

“Voice agent” covers several different jobs. Pick the one closest to your problem.

| Job | Direction | Start here |
| Answer calls and take bookings | Inbound | [AI receptionist](/services/ai-receptionist) |
| Call leads or customers | Outbound | [AI calling bots](/services/ai-calling-bots) |
| Fill the calendar by chat, text, or phone | Both | [AI appointment booking](/services/ai-appointment-booking) |
| Solve customer problems | Inbound | [AI customer support](/services/ai-customer-support) |

## Vapi, Retell AI, or GoHighLevel Voice AI?

| Platform | Published price | Best suited to |
| [Vapi](/services/vapi-integration) | $0.05 a minute for hosting, plus model, voice, and phone costs | Custom builds and developers |
| [Retell AI](/services/retell-ai-setup) | $0.07 to $0.31 a minute | Dedicated phone agents with built-in testing |
| [GoHighLevel Voice AI](/services/gohighlevel-ai) | $0.045 a minute plus voice, model, and phone costs, or a monthly plan | Businesses already on GoHighLevel |

Prices come from each company’s site on 11 December 2026. They are platform costs paid to the provider, separate from my setup fee.

## How to tell if a voice agent is working

Don’t judge it by how human it sounds. Judge it by outcomes:

- **Completed calls:** did the caller get what they rang for?
- **Transfers:** how many needed a person, and why?
- **Hang-ups:** at which sentence do people leave?
- **Wrong answers:** any at all, and what caused them?

I read transcripts every week in the first month, because real callers ask things nobody writes in a brief.`,
    related: [
      { label: 'AI automation services', href: '/services/ai-automation' },
      { label: 'AI receptionist', href: '/services/ai-receptionist' },
      { label: 'GoHighLevel AI', href: '/services/gohighlevel-ai' },
    ],
    faqs: [
      { q: 'How much does an AI voice agent cost?', a: 'There are two costs: setup, which depends on the call flow and integrations, and usage, which the platform charges by the minute. Published platform rates start around 5 to 7 US cents a minute before optional parts are added.' },
      { q: 'Can an AI voice agent transfer a call to a person?', a: 'Yes. You set the rules, such as an urgent request, a complaint, or the caller asking for a human. If nobody is free, it should take a message and alert someone.' },
      { q: 'Do I have to tell callers they are speaking to AI?', a: 'I recommend it, and some places require it. A short, honest opening line also prevents the awkward moment when the caller works it out.' },
      { q: 'Can I keep my existing phone number?', a: 'Usually, yes. You can forward missed or after-hours calls to the agent, or connect your phone provider to the platform.' },
      { q: 'Are AI voice agents good for healthcare?', a: 'They can help with booking and simple questions, but patient information brings legal duties such as HIPAA in the United States. Choose a platform that signs the right agreement and get advice before you launch.' },
    ],
  },
  {
    slug: 'ai-calling-bots',
    name: 'AI Calling Bot Setup',
    title: 'AI Calling Bots for Outbound Calls and Follow-Up',
    description: 'AI calling bot setup for outbound calls: new lead call-backs, appointment reminders, and lead reactivation, with consent checks, call outcomes in your CRM, and handoff to your team.',
    eyebrow: 'AI Calling Bots',
    h1: 'AI Calling Bots for Outbound Calls People Agreed To',
    heroText: 'I build outbound AI calling bots that ring new enquiries, confirm appointments, and reconnect with past customers, then log every outcome in your CRM.',
    cta: 'Build My Calling Bot',
    whatHeading: 'What is an AI calling bot?',
    what: [
      'An AI calling bot makes outbound phone calls and talks to the person who answers. It can confirm an appointment, ask a few qualifying questions, offer a time, and record the result. The calls start from an event in your system, such as a new form, or from a list you approve.',
      'It isn’t a cheap way to cold call strangers. Most people hang up on those, and in many countries the law restricts them. The bots that work call people who are expecting to hear from you.',
    ],
    forYou: [
      'New enquiries wait hours for a call back',
      'Your team spends mornings confirming appointments',
      'You have past leads who asked to hear from you and never did',
      'You can show that the people on your list agreed to be called',
    ],
    includedHeading: 'Outbound AI calls worth automating',
    includedIntro: 'Each one has a clear reason to call and a clear end.',
    included: [
      { title: 'New lead call-back', body: 'A call soon after someone asks for a quote or a call, while they still remember why.' },
      { title: 'Appointment confirmation', body: 'Confirm, reschedule, or cancel, with the calendar updated during the call.' },
      { title: 'Lead reactivation', body: 'A short check-in with past enquiries who agreed to contact.' },
      { title: 'Payment and renewal reminders', body: 'A polite reminder and a link by text. Card details are never taken by the bot.' },
      { title: 'Feedback calls', body: 'Two or three questions after a job, with unhappy customers passed to a person.' },
      { title: 'Outcome routing', body: 'Booked, call later, not interested, wrong number, or no answer, each with its own next step.' },
    ],
    process: [
      { title: 'Check the list', body: 'Where each number came from, what the person agreed to, and who must be removed.' },
      { title: 'Write the call', body: 'A short opening, one purpose, and an easy way to say no.' },
      { title: 'Small batch', body: 'We call a small group first and listen to every recording.' },
      { title: 'Scale with limits', body: 'Set calling hours, retry limits, and a daily cap before adding volume.' },
    ],
    body: `## The law comes before the script

In February 2024 the US Federal Communications Commission ruled that AI-generated voices count as “artificial” under the Telephone Consumer Protection Act. In practice, calls that use them generally need the person’s prior consent, and marketing calls need a higher standard of written consent. ([FCC announcement](https://www.fcc.gov/document/fcc-makes-ai-generated-voices-robocalls-illegal))

Other countries have their own rules on consent, calling hours, and do-not-call lists. I build the controls, but I’m not a lawyer, so check the rules for the places you call before you launch.

My minimum for any outbound project:

- A record of how and when each person agreed to be called
- Your business name in the first sentence, and an honest answer if someone asks “is this a robot?”
- A do-not-call request that takes effect straight away
- Calls only during reasonable local hours, with a retry limit

## A simple opening that works

“Hi Sara, this is the assistant from Northside Dental. You asked for a call about a check-up. Is now a good time for one quick question?”

That example is made up, but the pattern is useful: name, company, reason, permission. Four parts, one breath. If the bot can’t say why it is calling in one sentence, the campaign isn’t ready.

## AI calling bot or a person?

| Use the bot for | Use a person for |
| Confirming a time | Negotiating a price |
| Asking the same three questions | A large or complex sale |
| Calling back within minutes at any hour | Complaints and bad news |
| Logging every result the same way | Anyone who asks for a human |`,
    related: [
      { label: 'AI voice agents', href: '/services/ai-voice-agents' },
      { label: 'AI SDR system', href: '/services/ai-sdr' },
      { label: 'AI follow-up system', href: '/services/ai-follow-up-system' },
    ],
    faqs: [
      { q: 'Are AI calling bots legal?', a: 'They can be, depending on where you call, why, and whether the person agreed. In the United States, AI voices fall under the Telephone Consumer Protection Act, so consent matters. Get legal advice for your own case.' },
      { q: 'Can AI make cold calls?', a: 'The technology can, but I don’t set up cold calling to people who haven’t agreed. It performs badly, harms your name, and can break the law.' },
      { q: 'How many calls can an AI bot make at once?', a: 'It depends on the platform. Vapi lists 4 concurrent calls without a package and Retell lists 20 on pay as you go (December 2026). Most small businesses need far fewer.' },
      { q: 'What happens if someone doesn’t answer?', a: 'The bot can leave a short voicemail, send a text if you have permission, or try once more at another time. Set a retry limit so nobody is called again and again.' },
    ],
  },
  {
    slug: 'ai-receptionist',
    name: 'AI Receptionist and Phone Answering',
    title: 'AI Receptionist and Phone Answering Service',
    description: 'AI receptionist setup for small businesses. Answer every call day and night, handle common questions, book appointments, route urgent calls, and send your team a summary.',
    eyebrow: 'AI Receptionist',
    h1: 'AI Receptionist: Your Phone Answered, Day and Night',
    heroText: 'I set up an AI phone answering service for your business that greets callers, answers common questions, books appointments, and sends urgent calls to a real person.',
    cta: 'Set Up My AI Receptionist',
    whatHeading: 'What is an AI receptionist?',
    what: [
      'An AI receptionist is an AI phone answering system that picks up your business calls, talks to the caller, and completes simple tasks: answering questions, taking details, booking a slot, or transferring the call. You may also see it called AI phone answering or a virtual AI receptionist. They describe the same job.',
      'It can answer everything, or only the calls your team misses. I usually suggest the second to begin with. Your regular customers still reach people they know, and the calls that used to go to voicemail get handled.',
    ],
    forYou: [
      'Calls go to voicemail when you are on a job or with a client',
      'You get enquiries in the evening and at weekends',
      'You pay an answering service that only takes messages',
      'Your front desk can’t serve visitors and the phone at the same time',
    ],
    includedHeading: 'What your AI receptionist can do',
    includedIntro: 'We choose the tasks from your real calls, not from a feature list.',
    included: [
      { title: 'Answer common questions', body: 'Opening hours, location, parking, services, and starting prices you approve.' },
      { title: 'Book appointments', body: 'Offer real slots from your calendar and confirm by text.' },
      { title: 'Qualify callers', body: 'Ask what they need, where they are, and how urgent it is.' },
      { title: 'Route urgent calls', body: 'Transfer to the on-call number when a caller meets your rules.' },
      { title: 'Take good messages', body: 'Name, number, reason, and best time, sent to the right person.' },
      { title: 'Summarise every call', body: 'A short note and transcript saved to your CRM or inbox.' },
    ],
    process: [
      { title: 'Collect real calls', body: 'We list the ten reasons people ring you and the right answer to each.' },
      { title: 'Set the rules', body: 'What it may say, book, and promise, and when it must transfer.' },
      { title: 'Forward overflow', body: 'Your number stays the same. Unanswered calls go to the receptionist.' },
      { title: 'Improve', body: 'We review transcripts and fix the questions it struggled with.' },
    ],
    body: `## AI receptionist, answering service, or voicemail?

| | AI receptionist | Human answering service | Voicemail |
| Available | Any hour | Depends on your plan | Any hour |
| Answers questions | Yes, from your approved information | Limited to a script | No |
| Books into your calendar | Yes, if connected | Sometimes | No |
| Handles emotion and odd cases | Poorly, so it should transfer | Well | No |
| Cost | Setup plus usage by the minute | Monthly fee or per call | Usually free |

If most of your calls are sensitive or complicated, choose people. If most are “are you open?” and “can I book?”, an AI phone answering system is a good match.

## How an AI receptionist answers for different businesses

- **Restaurants:** opening hours, directions, and table requests. Large parties go to a manager.
- **Clinics and dentists:** new patient details and bookings. Anything medical or urgent goes to staff or emergency services.
- **Trades and home services:** the job type, postcode, and urgency, so a burst pipe isn’t treated like a quote for next month.
- **Law firms:** contact details and the type of matter, with no legal advice.
- **Salons:** service, stylist, and time, with a text to confirm.

## What to fix before you switch it on

An AI receptionist repeats whatever you give it. If your website says one price and your team says another, callers will hear both. Agree the answers first, then test with five friends who don’t know your business. Their questions will surprise you.`,
    related: [
      { label: 'AI voice agents', href: '/services/ai-voice-agents' },
      { label: 'AI appointment booking', href: '/services/ai-appointment-booking' },
      { label: 'AI customer support', href: '/services/ai-customer-support' },
    ],
    faqs: [
      { q: 'How much does an AI receptionist cost for a small business?', a: 'Expect a one-time setup and then usage charged by the minute. As a guide, Retell AI lists $0.07 to $0.31 a minute (December 2026), so the monthly figure depends on how many calls you get and how long they last.' },
      { q: 'Will callers know it is AI?', a: 'Many will, and that is fine. I recommend a short, honest greeting. Callers mind much less about AI than about not getting an answer.' },
      { q: 'Can an AI receptionist replace my receptionist?', a: 'I wouldn’t plan for that. It is best at overflow, after-hours calls, and repeat questions, which gives your receptionist time for the people who need them.' },
      { q: 'What is the difference between AI phone answering and an AI receptionist?', a: 'Very little. “AI phone answering” stresses picking up the call. “AI receptionist” usually includes booking, routing, and messages as well. This service covers both.' },
      { q: 'What happens if the AI can’t help the caller?', a: 'It apologises, offers to transfer the call or take a message, and alerts your team. That path is tested before launch.' },
    ],
  },
  {
    slug: 'ai-appointment-booking',
    name: 'AI Appointment Booking',
    title: 'AI Appointment Booking System and Setup',
    description: 'AI appointment booking setup: let customers book, reschedule, and confirm by website chat, text, WhatsApp, or phone, with live calendar availability, reminders, and no-show follow-up.',
    eyebrow: 'AI Appointment Booking',
    h1: 'AI Appointment Booking: From Question to Confirmed Slot',
    heroText: 'I build an AI booking assistant that answers the question stopping someone from booking, offers a real time, and confirms it, without the back-and-forth.',
    cta: 'Automate My Bookings',
    whatHeading: 'How does AI appointment booking work?',
    what: [
      'An AI appointment booking system chats or talks with a customer, checks your live calendar, offers suitable times, and books the slot. It then sends a confirmation and reminders. It can also reschedule or cancel, which frees the time for someone else.',
      'A normal booking link already handles people who know exactly what they want. AI earns its place with the others: the ones with a question first, the ones who reply “can you do Thursday?”, and the ones who phone.',
    ],
    forYou: [
      'Booking takes five messages and half a day',
      'People visit your booking page and leave',
      'No-shows leave gaps you can’t fill in time',
      'You book by phone, chat, and text, and the calendar suffers',
    ],
    includedHeading: 'What the AI booking setup includes',
    includedIntro: 'One set of rules and one calendar, on every channel.',
    included: [
      { title: 'Calendar rules', body: 'Services, durations, buffers, staff, travel time, and how late someone can book.' },
      { title: 'Chat and text booking', body: 'An assistant on your website, SMS, or WhatsApp that offers real slots.' },
      { title: 'Phone booking', body: 'A voice agent that books during the call.' },
      { title: 'Qualifying questions', body: 'Two or three questions that stop the wrong appointments reaching your diary.' },
      { title: 'Reminders', body: 'Confirmation and reminders with a one-tap way to change the time.' },
      { title: 'No-show follow-up', body: 'A kind message and a new link, and an alert if it was a valuable booking.' },
    ],
    process: [
      { title: 'Untangle the calendar', body: 'We fix the rules first, because AI can’t repair a messy diary.' },
      { title: 'Design the chat', body: 'The questions, the answers, and how times are offered.' },
      { title: 'Connect', body: 'Calendar, CRM, and messages linked and tested for double bookings.' },
      { title: 'Measure', body: 'We track bookings, reschedules, and no-shows by channel.' },
    ],
    body: `## Where appointments are lost

1. **Before booking:** the customer has one question and nobody answers it.
2. **While booking:** the page shows a time that is already taken, or asks for too much.
3. **After booking:** there is no reminder, so they forget.
4. **After a no-show:** nobody asks them to book again.

AI helps with the first and second. Simple automation handles the third and fourth, and it is cheaper. I set up the reminders first, because they need no AI at all.

## Offer two times, not twenty

When a person asks for an appointment, a good receptionist doesn’t read out the whole diary. They say, “I have Tuesday at 10 or Wednesday at 3. Does either work?” I design the AI to do the same. If neither suits, it asks for a preferred day and offers two more.

## Booking by chat, text, or phone?

| Channel | Works well when | Watch out for |
| Website chat | People compare options before booking | It must load fast on a phone |
| SMS | Customers are on the move | Consent and registration for US numbers |
| [WhatsApp](/services/whatsapp-automation) | Your customers already message you there | Rules on messages after 24 hours |
| [Phone](/services/ai-receptionist) | Urgent jobs, or customers who prefer to call | Names and emails can be misheard, so confirm by text |

## What you need to start

An online calendar that is correct, a list of services with durations, your cancellation policy, and one person who decides the rules. If you use Google Calendar, Outlook, Calendly, or GoHighLevel, it can usually be connected.`,
    related: [
      { label: 'AI receptionist', href: '/services/ai-receptionist' },
      { label: 'AI follow-up system', href: '/services/ai-follow-up-system' },
      { label: 'GoHighLevel setup', href: '/services/gohighlevel-setup' },
    ],
    faqs: [
      { q: 'Can AI book directly into Google Calendar?', a: 'Yes. The assistant checks your availability and creates the event. Keep one main calendar, because bookings made in places it can’t see will cause clashes.' },
      { q: 'Can customers reschedule with the AI?', a: 'Yes. They can ask in plain words or use a link in the reminder. You decide how late changes are allowed.' },
      { q: 'Do I need AI, or is a booking link enough?', a: 'If most visitors book without asking anything, a link and good reminders are enough. Add AI when questions, calls, or messages slow people down.' },
      { q: 'Does AI appointment booking stop no-shows?', a: 'It can’t stop all of them. Confirmations, reminders, and easy rescheduling give people fewer reasons to miss a slot, and follow-up helps you refill it.' },
    ],
  },
  {
    slug: 'ai-sdr',
    name: 'AI SDR System',
    title: 'AI SDR: Build an AI Sales Development System',
    description: 'AI SDR system setup for B2B teams: prospect research, personalised email drafts, reply handling, and demo booking, with human approval, deliverability checks, and clean CRM records.',
    eyebrow: 'AI SDR',
    h1: 'AI SDR System: Research and Outreach With a Person in Charge',
    heroText: 'I build an AI sales development system that finds the right accounts, prepares the research, drafts relevant messages, and sorts the replies, so your sales people spend time talking.',
    cta: 'Plan My AI SDR',
    whatHeading: 'What does AI SDR mean?',
    what: [
      'SDR stands for sales development representative, the person who researches prospects, starts conversations, and books meetings. An AI SDR is a set of AI tools and automations that does part of that job: building lists, researching companies, drafting emails, handling simple replies, and offering meeting times.',
      'I say “part” on purpose. AI is good at reading fifty company pages before lunch. It is poor at judging which account matters most or rescuing a tense conversation. The systems that last keep a person in the loop for both.',
    ],
    forYou: [
      'You sell to other businesses and know who your best customers are',
      'Your sales people spend more time researching than talking',
      'You have a proven message and want to reach more of the right people',
      'You tried an AI SDR tool and it sent embarrassing emails',
    ],
    includedHeading: 'What an AI SDR system includes',
    includedIntro: 'Built as connected steps you can inspect, not a black box.',
    included: [
      { title: 'Ideal customer rules', body: 'Who to contact, who to skip, and the signals that make now a good time.' },
      { title: 'Research agent', body: 'A short brief on each account with links to where every fact came from.' },
      { title: 'Message drafts', body: 'Emails and LinkedIn notes based on the research, in your voice.' },
      { title: 'Approval queue', body: 'A person approves, edits, or rejects before anything is sent.' },
      { title: 'Reply sorting', body: 'Interested, not now, wrong person, and unsubscribe, each routed correctly.' },
      { title: 'CRM sync', body: 'Every contact, message, and outcome recorded once, with no duplicates.' },
    ],
    process: [
      { title: 'Study wins', body: 'We look at your best customers and what started each deal.' },
      { title: 'Write by hand', body: 'We send a small batch manually to prove the message first.' },
      { title: 'Automate research', body: 'AI takes over the reading and drafting. You keep approval.' },
      { title: 'Grow carefully', body: 'Volume goes up only while replies and deliverability stay healthy.' },
    ],
    body: `## AI SDR or human SDR?

| Task | AI | Person |
| Researching accounts | Fast and tireless | Better at spotting what matters |
| First draft of an email | Good with strong input | Better with nuance |
| Sending at the right time | Reliable | Forgets |
| Handling “not now, try in March” | Good | Good, if they remember |
| Discovery calls and objections | Weak | Strong |
| Building a relationship | No | Yes |

For most small teams the best result isn’t a replacement. It is one good sales person with the preparation already done.

## Why AI SDR tools disappoint

**The list is wrong.** Better writing can’t save an email to someone who would never buy.

**The personalisation is fake.** “I loved your recent post” fools nobody. A useful line connects something true about their business to the problem you solve.

**Volume damages the domain.** Too many emails from a new domain leads to spam folders, and then your normal emails suffer too. I use a separate sending domain, proper authentication, and a slow build-up.

**Nobody reads the replies.** A warm reply that waits three days is worse than no campaign.

## Rules I follow for cold email

Cold email is treated differently around the world. The US CAN-SPAM Act requires accurate sender details, a postal address, and a working opt-out. The UK, the EU, and Canada are stricter in different ways. Check the rules where your prospects are, and honour every opt-out. AI phone calls have tighter rules again, which I explain on the [AI calling bots](/services/ai-calling-bots) page.`,
    related: [
      { label: 'AI lead generation', href: '/services/ai-lead-generation' },
      { label: 'AI calling bots', href: '/services/ai-calling-bots' },
      { label: 'CRM automation', href: '/services/crm-automation' },
      { label: 'Marketing engineer vs. GTM engineer', href: '/blog/marketing-engineer-vs-gtm-engineer' },
    ],
    faqs: [
      { q: 'What is the full form of AI SDR?', a: 'AI SDR means artificial intelligence sales development representative. It refers to software that handles parts of prospecting and outreach that a human SDR normally does.' },
      { q: 'Can an AI SDR replace my sales team?', a: 'No. It can remove a lot of research and admin. Discovery, trust, and closing still need people, especially for larger deals.' },
      { q: 'Which AI SDR tools do you use?', a: 'It depends on your CRM and budget. I often build from parts you control, such as a data source, an AI model, n8n or Make, and your own email tool, so you can change one part without losing the rest.' },
      { q: 'How many meetings will an AI SDR book?', a: 'I can’t promise a number, and I would be careful with anyone who does. It depends on your market, offer, list, and message. We test with a small batch and decide from real replies.' },
    ],
  },
  {
    slug: 'vapi-integration',
    name: 'Vapi AI Integration',
    title: 'Vapi AI Integration and Voice Agent Setup',
    description: 'Vapi AI integration service: assistants, squads, tools, webhooks, and phone numbers connected to GoHighLevel, HubSpot, calendars, and your own API, with testing and cost control.',
    eyebrow: 'Vapi AI',
    h1: 'Vapi AI Integration With Your CRM, Calendar, and Phone',
    heroText: 'I build Vapi voice agents and connect them to the systems your business runs on, so the agent can look things up, take action, and leave a clean record.',
    cta: 'Integrate Vapi',
    whatHeading: 'What is Vapi AI?',
    what: [
      'Vapi is a developer platform for building AI voice agents that make and receive phone calls. It connects three parts, speech-to-text, a language model, and text-to-speech, and lets you choose the provider for each. You can build a basic agent in the dashboard and go further with its API.',
      'That flexibility is why people choose Vapi, and also why integration takes care. A demo agent that chats nicely is quick. An agent that checks your calendar, handles an API error mid-sentence, and writes the right note to your CRM is a proper project.',
    ],
    forYou: [
      'You built a Vapi demo and need it to work with real systems',
      'You want to choose the model and voice, not accept a package',
      'You need an agent to read from or write to your own software',
      'Your Vapi bill is higher than you expected',
    ],
    includedHeading: 'What a Vapi integration includes',
    includedIntro: 'From the prompt to what happens after the call ends.',
    included: [
      { title: 'Assistant design', body: 'System prompt, first message, voice, interruptions, and ending rules.' },
      { title: 'Tools', body: 'Functions the agent can call, such as check availability, book, or find a customer.' },
      { title: 'Webhooks', body: 'Call events and structured results sent to GoHighLevel, HubSpot, n8n, or your server.' },
      { title: 'Squads', body: 'Several specialist assistants that pass a caller between them, when one isn’t enough.' },
      { title: 'Phone setup', body: 'A Vapi number, or your existing Twilio, Telnyx, or Vonage numbers.' },
      { title: 'Monitoring', body: 'Alerts for failed calls and tool errors, and a routine for reading transcripts.' },
    ],
    process: [
      { title: 'Define the call', body: 'Purpose, data needed, actions allowed, and when to transfer.' },
      { title: 'Build the tools', body: 'I make and test the API connections before the agent uses them.' },
      { title: 'Simulate and call', body: 'Simulated calls first, then real ones with noise and interruptions.' },
      { title: 'Publish', body: 'A saved version goes live, so an earlier one can be restored.' },
    ],
    body: `## Vapi AI pricing explained

Vapi charges for hosting, and passes on the cost of the other parts. These are the published figures on 11 December 2026. ([Vapi pricing](https://vapi.ai/pricing))

| Part | Published price |
| Vapi hosting | $0.05 a minute |
| Transcriber (Deepgram example) | About $0.01 a minute |
| Language model (OpenAI example) | About $0.008 to $0.045 a minute |
| Voice (ElevenLabs example) | About $0.015 to $0.024 a minute |
| Phone line through Twilio | $0.008 a minute inbound, $0.014 outbound |
| Vapi’s own telephony | Free |
| HIPAA add-on | $2,000 a month |

Vapi’s calculator puts 1,000 minutes at roughly $82 to $129 a month with its example providers. New accounts get $5 in free credit. The easy savings are usually a smaller model for simple calls, a shorter prompt, and ending calls that have gone silent.

## Connecting Vapi to GoHighLevel

A common pattern looks like this:

1. A form in GoHighLevel starts a workflow.
2. The workflow sends a webhook that asks Vapi to call the lead, if they agreed to a call.
3. During the call, the agent uses a tool to fetch open slots from the calendar.
4. The agent books the slot and reads it back to confirm.
5. After the call, Vapi sends the summary and outcome to a webhook.
6. The contact, the pipeline stage, and any follow-up text are updated.

The step people miss is number 5 with a failed call. No answer, voicemail, and a dropped line each need their own path, or the lead sits in limbo.

## Vapi or Retell AI?

Choose Vapi when you want control over each component, or you are building voice into your own product. Choose [Retell AI](/services/retell-ai-setup) when you want more of the call features ready made. Both are capable. The quality of your call design makes a bigger difference than the logo.`,
    related: [
      { label: 'Retell AI setup', href: '/services/retell-ai-setup' },
      { label: 'AI voice agents', href: '/services/ai-voice-agents' },
      { label: 'API integration', href: '/services/api-integration' },
      { label: 'n8n automation', href: '/services/n8n-automation' },
    ],
    faqs: [
      { q: 'How much does Vapi AI cost per minute?', a: 'Vapi charges $0.05 a minute for hosting and passes model, voice, and phone costs through. Its own calculator shows about $0.08 to $0.13 a minute in total with example providers (December 2026).' },
      { q: 'Does Vapi integrate with GoHighLevel?', a: 'Yes, through Vapi’s tools and webhooks, directly or with n8n or Make in between. It can read availability, book appointments, and update contacts.' },
      { q: 'Can I use Vapi without coding?', a: 'You can build and test a simple agent in the dashboard without code. Connecting it to your systems reliably usually needs someone comfortable with APIs.' },
      { q: 'Who owns the Vapi account?', a: 'You should. Create it with your email and card, then invite me. You keep the agents, numbers, and call data if we stop working together.' },
    ],
  },
  {
    slug: 'retell-ai-setup',
    name: 'Retell AI Setup',
    title: 'Retell AI Setup: Voice Agents Built and Tested',
    description: 'Retell AI setup service: single-prompt and conversation flow agents, knowledge base, phone numbers, warm transfer, CRM sync, and simulation testing before your customers call.',
    eyebrow: 'Retell AI',
    h1: 'Retell AI Setup: From Blank Dashboard to Tested Phone Agent',
    heroText: 'I set up Retell AI voice agents with the right structure, a clean knowledge base, and real test calls, so the first customer isn’t your first tester.',
    cta: 'Set Up Retell AI',
    whatHeading: 'What is Retell AI?',
    what: [
      'Retell AI is a platform to build, test, and run AI voice and chat agents. It handles the phone connection, speech, and language model in one place, and includes call features such as warm transfer, voicemail detection, a knowledge base, and call analysis.',
      'Because so much is built in, the setup work shifts from plumbing to judgement: how the agent should speak, which structure fits the call, what it knows, and how you prove that it is ready.',
    ],
    forYou: [
      'You want a phone agent without assembling every part yourself',
      'Your agent sounds good but forgets steps or makes things up',
      'You need calls passed smoothly to a person',
      'You want proper testing before real customers are involved',
    ],
    includedHeading: 'What the Retell AI setup includes',
    includedIntro: 'Everything needed for one agent to do one job reliably.',
    included: [
      { title: 'Agent structure', body: 'A single prompt for flexible calls, or a conversation flow for calls with fixed steps.' },
      { title: 'Prompt and voice', body: 'Tone, pace, pronunciation of names, and what to say when it doesn’t know.' },
      { title: 'Knowledge base', body: 'Website pages and documents trimmed to what callers actually ask.' },
      { title: 'Phone connection', body: 'A Retell number or your own provider over SIP.' },
      { title: 'CRM and calendar', body: 'Bookings, contact updates, and call results sent where your team works.' },
      { title: 'Test suite', body: 'Simulated conversations you can run again after every change.' },
    ],
    process: [
      { title: 'Choose the job', body: 'One call type, one goal, one definition of success.' },
      { title: 'Build the simplest version', body: 'I start with a single prompt and add structure only where it is needed.' },
      { title: 'Test', body: 'Simulations, then live calls from different phones and places.' },
      { title: 'Go live and listen', body: 'Launch on part of your calls and review the recordings.' },
    ],
    body: `## Single prompt or conversation flow?

Retell’s own documentation suggests starting with a single prompt and moving to a conversation flow when you need more control. I agree.

| | Single prompt | Conversation flow |
| Good for | Bookings, support, lead qualification | Intake forms, compliance scripts, fixed steps |
| Feels | More natural | More controlled |
| Easy to change | Yes | Takes longer |
| Common problem | Skips a step in a long call | Sounds stiff if callers jump around |

## Retell AI pricing

Retell charges by usage, with no monthly platform fee on pay as you go. Published figures on 11 December 2026 ([Retell AI pricing](https://www.retellai.com/pricing)):

- **Voice agents overall:** $0.07 to $0.31 a minute
- **Platform fee:** $0.055 a minute, included in that range
- **Voices:** from $0.015 a minute, ElevenLabs from $0.04
- **Phone numbers:** $2 a month for a US number
- **US calls through Retell’s phone provider:** $0.015 a minute
- **Included:** 20 concurrent calls and 10 knowledge bases

The language model is the part that changes the bill most. I test a cheaper model first and upgrade only if the calls need it.

## Ten test calls I make before launch

1. A normal call that should succeed
2. A caller who interrupts constantly
3. A caller who says nothing
4. A noisy street or a car
5. A strong accent and an unusual surname
6. A question the agent shouldn’t answer
7. A caller who changes their mind halfway
8. A request for a time that isn’t available
9. An angry caller who asks for a manager
10. Someone trying to make it ignore its instructions

If the agent handles those ten, it is ready for a small share of real calls.`,
    related: [
      { label: 'Vapi integration', href: '/services/vapi-integration' },
      { label: 'AI receptionist', href: '/services/ai-receptionist' },
      { label: 'AI voice agents', href: '/services/ai-voice-agents' },
    ],
    faqs: [
      { q: 'How much does Retell AI cost?', a: 'Retell lists $0.07 to $0.31 a minute for voice agents on pay as you go (December 2026). The exact rate depends on the language model, voice, and phone connection you choose.' },
      { q: 'Does Retell AI work with GoHighLevel?', a: 'Yes. Retell’s documentation lists GoHighLevel among its CRM integrations, along with Salesforce, HubSpot, Dynamics 365, and Zoho CRM.' },
      { q: 'Can Retell AI transfer a call to a human?', a: 'Yes. It supports warm transfer, where the person receiving the call gets context before they speak to the caller.' },
      { q: 'Is Retell AI better than Vapi?', a: 'Neither is better for everyone. Retell includes more call features ready made. Vapi gives you more control over each part. Choose based on who will maintain the agent.' },
    ],
  },
  {
    slug: 'ai-customer-support',
    name: 'AI Customer Support Setup',
    title: 'AI Customer Support Agents and Chatbot Setup',
    description: 'AI customer support setup for small teams: an AI support agent trained on your help content, order and booking lookups, smart escalation, and a review process to catch wrong answers.',
    eyebrow: 'AI Customer Support',
    h1: 'AI Customer Support That Solves Easy Tickets and Escalates the Rest',
    heroText: 'I set up an AI support agent that answers repeat questions from your own help content, checks simple account details, and passes anything difficult to your team with the full story.',
    cta: 'Improve My Support',
    whatHeading: 'What is AI customer support?',
    what: [
      'AI customer support uses an AI agent to answer customer questions by chat, email, messaging, or phone. It finds the answer in your help articles and policies, can look up an order or booking, and hands over to a person when it isn’t sure or the customer asks.',
      'The goal isn’t to hide your team behind a bot. It is to give quick answers to “where is my order?” so your people have time for the customer with a real problem.',
    ],
    forYou: [
      'The same questions fill your inbox every day',
      'Customers wait overnight for a two-line answer',
      'Your team is small and support grows with every sale',
      'Your help articles exist, but nobody finds them',
    ],
    includedHeading: 'What the AI support setup includes',
    includedIntro: 'Good support content first, then the agent.',
    included: [
      { title: 'Ticket review', body: 'Your recent questions grouped by topic, volume, and risk.' },
      { title: 'Help content', body: 'Missing and outdated answers written in short, clear articles.' },
      { title: 'Support agent', body: 'Answers grounded in your content, with a link to the source.' },
      { title: 'Lookups', body: 'Order status, booking details, or account information from your systems, after checking identity.' },
      { title: 'Escalation', body: 'Handover with the conversation, the customer’s details, and what was already tried.' },
      { title: 'Quality checks', body: 'A weekly sample of conversations, scored for accuracy and tone.' },
    ],
    process: [
      { title: 'Sort', body: 'We pick the safe, frequent questions the AI should handle first.' },
      { title: 'Write', body: 'I fix the answers it will rely on.' },
      { title: 'Shadow', body: 'The AI drafts and your team sends, until the drafts are good.' },
      { title: 'Open up', body: 'It replies on its own for approved topics. Others still go to people.' },
    ],
    body: `## What should AI answer, and what should it never answer?

| Safe to automate | Automate with a check | Always a person |
| Opening hours and delivery times | Returns and exchanges | Complaints and legal threats |
| How-to questions | Changing a booking | Safety or medical questions |
| Order status | Discount requests | Account security problems |
| Finding the right product page | Refunds under a set amount | A customer who asks for a human |

Write this list before choosing a tool. It is the most useful page in the whole project.

## Measure resolution, not deflection

Many tools report “deflection”, the share of chats that never reached a person. That number goes up when customers give up. I prefer these:

- **Resolved:** the customer confirmed it, or didn’t come back with the same problem
- **Reopened:** how often they returned within a few days
- **Time to a human:** for people who needed one
- **Wrong answers:** counted, explained, and fixed

## Chat, email, or phone support?

Start where the repeat questions arrive. Website chat is the simplest to test. Email is a good second step, because the AI can draft and a person can approve. Phone support is the hardest, since mistakes happen live, so I leave it until the written answers are reliable. When you are ready, see [AI voice agents](/services/ai-voice-agents).

If you mainly want a bot to bring in enquiries, an [AI chatbot for lead capture](/services/ai-chatbots) is a closer match.`,
    related: [
      { label: 'AI chatbots', href: '/services/ai-chatbots' },
      { label: 'AI receptionist', href: '/services/ai-receptionist' },
      { label: 'WhatsApp automation', href: '/services/whatsapp-automation' },
    ],
    faqs: [
      { q: 'Will AI replace my customer support team?', a: 'That isn’t how I set it up. It removes repeat questions so your team can spend longer on the cases that need care and judgement.' },
      { q: 'How do you stop the AI giving wrong answers?', a: 'I limit it to your approved content, tell it to say when it doesn’t know, block risky topics, and have a person review conversations every week. Errors can still happen, so there is always a route to a human.' },
      { q: 'Does it work with my help desk?', a: 'Most popular help desks and CRMs have an API or built-in AI features. I check what yours offers first, because using the tool you already pay for is often the best choice.' },
      { q: 'How much content do I need to start?', a: 'Less than you think. Twenty accurate answers to your most common questions are more useful than two hundred old articles.' },
    ],
  },
]
