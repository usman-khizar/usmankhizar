import type { ServicePageData } from '../service-pages'

// GoHighLevel service pages. Platform facts checked on 11 December 2026 on gohighlevel.com/pricing and help.gohighlevel.com
// (snapshots 48000982511, CSV import 155000004432, AI pricing 155000006652, A2P 155000007237 and 155000004746,
// Conversation AI 155000001335, white-label domain 48000982207, duplicates 48001181714, email senders 155000001634).
// Keep every claim true: no invented results, clients, or prices.

export const gohighlevelPages: ServicePageData[] = [
  {
    slug: 'gohighlevel-consultant',
    name: 'GoHighLevel Consultant',
    title: 'GoHighLevel Consultant: Strategy Before You Build',
    description: 'GoHighLevel consultant for owners and agencies. Get a clear plan for your plan choice, pipelines, automations, texting compliance, and migration before you pay for a build.',
    eyebrow: 'GoHighLevel Consulting',
    h1: 'GoHighLevel Consultant: Get the Plan Right Before You Build',
    heroText: 'I help you decide what to build in GoHighLevel, in what order, and what to leave out. You end up with a written roadmap your own team, your VA, or I can follow.',
    cta: 'Plan My GoHighLevel Account',
    whatHeading: 'What does a GoHighLevel consultant do?',
    what: [
      'A GoHighLevel consultant works out how the platform should fit your business: which plan you need, how leads should move through your pipeline, which automations are worth building, and what has to be in place before you send a text. The output is a decision and a plan, not a finished account.',
      'That is different from a GoHighLevel expert, who does the building. Hire a consultant when the question is “what should we do?” and an expert when the question is “who can do it?”. I do both, but I keep them separate so you aren’t sold a build you don’t need.',
    ],
    forYou: [
      'You are choosing between HighLevel plans, or HighLevel and another CRM',
      'You have an account, but every new automation makes it harder to follow',
      'Your team can build, and needs someone to design the system first',
      'You run an agency and are deciding whether to sell software',
    ],
    includedHeading: 'What GoHighLevel consulting covers',
    includedIntro: 'We choose the topics that matter to you. These are the usual ones.',
    included: [
      { title: 'Sales process mapping', body: 'How an enquiry becomes a customer today, who owns each step, and where people are lost.' },
      { title: 'Plan and cost review', body: 'Starter, Unlimited, or Founder, plus the usage costs for calls, texts, email, and AI that sit on top.' },
      { title: 'Account architecture', body: 'Sub-accounts, pipelines, stages, custom fields, tags, and naming rules, designed before anything is built.' },
      { title: 'Automation strategy', body: 'A ranked list of workflows, with the trigger, the message, and the reason each one exists.' },
      { title: 'Compliance check', body: 'What your forms, privacy policy, and opt-in wording need before A2P 10DLC registration for US texting.' },
      { title: 'Roadmap', body: 'A written order of work with what to fix now, what to build next, and what to drop.' },
    ],
    process: [
      { title: 'Discovery call', body: 'You show me how leads arrive and what happens next. I ask a lot of questions.' },
      { title: 'Account review', body: 'If you have an account, I look at it with limited user access, not your password.' },
      { title: 'Written plan', body: 'You get the architecture, the workflow list, and the reasons behind each choice.' },
      { title: 'Decide', body: 'Build it yourself, give it to your team, or ask me to quote for the build.' },
    ],
    body: `## Consultant, expert, or virtual assistant?

People search for all three and often mean different things. This is how I would choose.

| You need | Hire | What you get |
| A decision or a plan | Consultant | A written roadmap and account design |
| Something built or fixed | [GoHighLevel expert](/services/gohighlevel-expert) | Working pipelines, forms, and workflows |
| Someone to run it each week | [GoHighLevel virtual assistant](/services/gohighlevel-virtual-assistant) | Ongoing updates, uploads, and checks |
| A clear list of what is wrong | [GoHighLevel audit](/services/gohighlevel-audit) | Findings ranked by how much they cost you |

## Questions worth answering before you build

Most rebuilds can be traced back to a question nobody asked at the start. I ask these first.

- **What counts as a lead?** A form fill, a call, a chat, a walk-in? Each one needs a way into the CRM.
- **Who replies first, and how fast?** The best workflow still fails if it assigns the lead to nobody.
- **What does each pipeline stage mean?** If two people would put the same deal in different stages, the stage needs a better definition.
- **Which numbers do you actually use?** Reports follow from fields. If you want revenue by source, the source has to be captured on day one.
- **Do you text people in the United States?** Then registration, consent wording, and your website come before the campaign.

## Do you need the $497 plan?

Often not. HighLevel’s published plans start at $97 a month for up to three sub-accounts and $297 a month for unlimited sub-accounts. The $497 Founder plan adds SaaS mode, which matters only if you plan to resell the software. I compare them properly in my [GoHighLevel pricing guide](/blog/gohighlevel-pricing).`,
    related: [
      { label: 'GoHighLevel audit', href: '/services/gohighlevel-audit' },
      { label: 'GoHighLevel setup', href: '/services/gohighlevel-setup' },
      { label: 'GoHighLevel pricing', href: '/blog/gohighlevel-pricing' },
    ],
    faqs: [
      { q: 'What is the difference between a GoHighLevel consultant and a GoHighLevel expert?', a: 'A consultant plans the system: plan choice, account design, automation strategy, and order of work. An expert builds and fixes it. Some people do both, but they are different jobs and should be scoped separately.' },
      { q: 'Do I need a consultant if I already have an account?', a: 'It helps when the account works against you, for example when nobody knows what each workflow does or reports don’t match reality. A review usually shows whether to repair the account or redesign parts of it.' },
      { q: 'Can you work with my in-house team or VA?', a: 'Yes. The roadmap is written so someone else can build from it. I can also review their work before it goes live.' },
      { q: 'Do you need my password?', a: 'No. You can add me as a user to the sub-account with the permissions the review needs, then remove me when we finish.' },
    ],
  },
  {
    slug: 'gohighlevel-setup',
    name: 'GoHighLevel Setup Service',
    title: 'GoHighLevel Setup Service and CRM Implementation',
    description: 'Done-for-you GoHighLevel setup: pipelines, custom fields, calendars, forms, domains, email authentication, A2P 10DLC registration, and the first follow-up workflows, tested and handed over.',
    eyebrow: 'GoHighLevel Setup',
    h1: 'GoHighLevel Setup Service: Your CRM Built Around How You Sell',
    heroText: 'I set up your GoHighLevel account from an empty sub-account to a working CRM: contacts, pipelines, booking, email, texting, and follow-up, tested before your first real lead goes in.',
    cta: 'Get My Account Set Up',
    whatHeading: 'What is included in a GoHighLevel setup?',
    what: [
      'A GoHighLevel setup connects your domain, email, phone, calendars, and forms to one CRM, then builds the pipeline and first workflows that move a lead from enquiry to booking. A complete setup also covers the parts people skip: email authentication, text message registration, and testing.',
      'You can do it yourself with HighLevel’s help articles. The reason to hire someone is order. Pipelines depend on your sales process, workflows depend on fields and tags, and texting depends on registration. Build them in the wrong order and you end up redoing the first half.',
    ],
    forYou: [
      'You started the trial and don’t want to waste it on a half-built account',
      'You are moving from spreadsheets or an inbox to a real CRM',
      'Your emails land in spam or your texts don’t deliver',
      'You want the account tested before you send ad traffic to it',
    ],
    includedHeading: 'GoHighLevel setup checklist',
    includedIntro: 'This is the order I work in, because each step depends on the one before it.',
    included: [
      { title: 'Business profile and users', body: 'Company details, time zone, team members, and permissions, so people see only what they should.' },
      { title: 'Domain and email', body: 'A dedicated sending domain with SPF, DKIM, and DMARC records, so your messages can be trusted.' },
      { title: 'Phone and texting', body: 'A number, missed call text back, and A2P 10DLC registration if you text people in the United States.' },
      { title: 'Fields, tags, and pipeline', body: 'Custom fields you will actually use, clear tag names, and stages that match your sales process.' },
      { title: 'Forms and calendars', body: 'Lead capture and booking pages that sync with your calendar and create clean contact records.' },
      { title: 'First workflows', body: 'Instant reply, lead assignment, follow-up, appointment reminders, and no-show recovery.' },
    ],
    process: [
      { title: 'Map', body: 'We write down your sales process and turn it into stages, fields, and rules.' },
      { title: 'Build', body: 'I set up the account in the order above and keep notes on every setting.' },
      { title: 'Test', body: 'I run test contacts through each form, calendar, and workflow and fix what breaks.' },
      { title: 'Hand over', body: 'You get an account map, a recorded walkthrough, and answers to your team’s questions.' },
    ],
    body: `## The part that delays most setups: text message registration

If you send texts to US numbers from a normal local number, carriers expect an A2P 10DLC registration. It has two parts: your brand (who you are) and your campaign (what you send). HighLevel’s own help articles list common reasons a campaign is rejected:

- The website on the application doesn’t load, or points to a form instead of your main business site
- The consent checkbox doesn’t match the type of messages described in the campaign
- Sample messages use a public link shortener such as bit.ly
- The business name on the website doesn’t match the registered name

I prepare the website wording, opt-in form, privacy policy, and sample messages before submitting. Carriers make the decision, so nobody can promise approval or a date, but a clean application avoids the common problems. ([HighLevel: how to get approved](https://help.gohighlevel.com/support/solutions/articles/155000007237))

## Decide your duplicate rule on day one

When someone fills in two forms, should GoHighLevel update one contact or create a second? There is a setting for it, and it matches on email or phone. If it is wrong, the same person gets two welcome sequences and your lead count is inflated. I set it before connecting the first form.

## DIY, snapshot, or done for you?

| Route | Good when | Watch out for |
| Do it yourself | You have time and a simple process | Skipped testing and email authentication |
| Load a snapshot | Your process is close to the template | Generic stages and copy nobody edits |
| Done for you | Leads are already coming in | Make sure you get documentation, not only a login |

If you run several locations or clients, build one account properly and turn it into a [GoHighLevel snapshot](/services/gohighlevel-snapshot). If you already have data elsewhere, start with the [migration plan](/services/gohighlevel-migration).`,
    related: [
      { label: 'GoHighLevel automation', href: '/services/gohighlevel-automation' },
      { label: 'GoHighLevel migration', href: '/services/gohighlevel-migration' },
      { label: 'CRM setup for other platforms', href: '/services/crm-setup' },
      { label: 'GoHighLevel pricing', href: '/blog/gohighlevel-pricing' },
    ],
    faqs: [
      { q: 'How much does a GoHighLevel setup cost?', a: 'It depends on the number of pipelines, calendars, funnels, and integrations. After a short call you get a fixed quote in writing. HighLevel’s own subscription and usage charges are separate and paid directly to HighLevel.' },
      { q: 'Do I need a GoHighLevel account before you start?', a: 'Yes. The account should be in your name and on your card, so you always own it. You then add me as a user.' },
      { q: 'Can you set up GoHighLevel during the free trial?', a: 'We can start then, but plan for longer than the 14-day trial if you need text messaging, because registration is reviewed by outside parties.' },
      { q: 'Will my emails go to spam?', a: 'A dedicated sending domain with SPF, DKIM, and DMARC gives you the right foundation. Where emails land also depends on your list, your content, and how often people mark them as spam.' },
      { q: 'What happens after the setup?', a: 'You get documentation and a recorded walkthrough. If you want ongoing help, I offer GoHighLevel support as a separate service.' },
    ],
  },
  {
    slug: 'gohighlevel-automation',
    name: 'GoHighLevel Automation Services',
    title: 'GoHighLevel Automation and Workflow Services',
    description: 'GoHighLevel automation services: lead follow-up, missed call text back, appointment reminders, no-show recovery, and review requests, built with clear triggers, exits, and tests.',
    eyebrow: 'GoHighLevel Automation',
    h1: 'GoHighLevel Automation: Workflows That Follow Up Every Lead',
    heroText: 'I build HighLevel automation that replies, reminds, and follows up without annoying people: clear triggers, sensible timing, and a stop rule when someone answers.',
    cta: 'Automate My Follow-Up',
    whatHeading: 'What can GoHighLevel automation do?',
    what: [
      'GoHighLevel automation uses workflows. A trigger starts the workflow, such as a form submission, a booking, or a missed call. Actions then run in order: send a text, wait, check a condition, assign a user, move the deal, or alert your team.',
      'The builder makes it easy to add steps and easy to forget how they interact. Good automation is less about the number of workflows and more about three rules: what starts it, what stops it, and who is told when it fails.',
    ],
    forYou: [
      'New leads wait hours for a first reply',
      'People book and don’t turn up',
      'Contacts get the same message twice, or after they have already bought',
      'You want a few solid workflows instead of forty half-finished ones',
    ],
    includedHeading: 'GoHighLevel workflows I build',
    includedIntro: 'Start with the first three. They cover the leads most businesses already lose.',
    included: [
      { title: 'New lead response', body: 'An instant text or email, an internal alert, and an owner, for every form, ad, and chat.' },
      { title: 'Missed call text back', body: 'A text to the caller when nobody picks up, so they don’t simply ring the next business.' },
      { title: 'Appointment reminders', body: 'Confirmation, reminders, and a reschedule link, timed around the booking.' },
      { title: 'No-show recovery', body: 'A polite message and a rebooking link when someone misses their slot.' },
      { title: 'Long-term nurture', body: 'Useful, spaced-out messages for people who aren’t ready yet, with an easy way out.' },
      { title: 'Review requests', body: 'A request after the job is done, sent to every customer and not only the happy ones.' },
    ],
    process: [
      { title: 'List', body: 'We list the moments where leads wait, go quiet, or get forgotten.' },
      { title: 'Write', body: 'I draft the messages and timing. You approve the wording before it is built.' },
      { title: 'Build and test', body: 'Each workflow runs with test contacts, including the awkward paths.' },
      { title: 'Watch', body: 'We check real contacts after launch and adjust the timing and copy.' },
    ],
    body: `## A new-lead workflow, step by step

This is a simple version of the workflow I would build first. It’s an example to show the logic, not a template for every business.

1. **Trigger:** a form is submitted or a lead ad comes in.
2. **Clean up:** check for an existing contact, then record the source.
3. **Reply:** send a short text or email that answers what they asked for.
4. **Assign:** give the lead an owner and send that person an alert.
5. **Wait, then check:** if they reply or book, stop. If not, send one useful follow-up.
6. **Create a task:** after a set time with no reply, ask a human to call.
7. **Close the loop:** move the deal to the right stage so reports stay accurate.

## Why GoHighLevel workflows go wrong

- **Saved but not published.** In HighLevel these are two separate things. A workflow can be saved and still be in draft.
- **No exit.** The contact books a call and still gets “Just checking in”.
- **Two triggers for one event.** A form trigger and a tag trigger both fire, so the message goes out twice.
- **Tested once with the same contact.** HighLevel says its test button isn’t perfect, especially when you reuse a contact. I test with fresh contacts and a live run.
- **No record of changes.** The builder has a version history. I also keep a plain list of every workflow, what starts it, and what stops it.

## When to use n8n, Make, or Zapier as well

If the data lives in GoHighLevel, build it there. Use an outside tool when you need to join several systems, transform data, or call an API that HighLevel doesn’t connect to. I compare the options on the [workflow automation](/services/workflow-automation) page.`,
    related: [
      { label: 'GoHighLevel AI', href: '/services/gohighlevel-ai' },
      { label: 'AI follow-up system', href: '/services/ai-follow-up-system' },
      { label: 'Email and SMS marketing', href: '/services/email-sms-marketing' },
      { label: 'GoHighLevel setup', href: '/services/gohighlevel-setup' },
    ],
    faqs: [
      { q: 'What is a trigger in GoHighLevel?', a: 'A trigger is the event that starts a workflow, such as a form submission, a new appointment, or a customer reply. You can add conditions so the workflow runs only for the right contacts.' },
      { q: 'How do I stop a GoHighLevel workflow when someone replies?', a: 'Build the stop into the workflow with a reply condition or the response setting, and remove the contact from related workflows too. Then test it with a fresh contact.' },
      { q: 'Does GoHighLevel automation cost extra?', a: 'Standard workflows are part of the subscription. Texts, calls, and emails are charged by usage, and premium and AI actions have their own charges. HighLevel publishes the current rates in its pricing guide.' },
      { q: 'Can you fix workflows someone else built?', a: 'Yes. I document what each one does first, then repair, combine, or retire them. Deleting things before you understand them is how accounts break.' },
    ],
  },
  {
    slug: 'gohighlevel-support',
    name: 'GoHighLevel Support',
    title: 'GoHighLevel Support and Account Maintenance',
    description: 'GoHighLevel support for business owners and agencies: broken workflows, calendar sync, email deliverability, texting errors, and monthly account maintenance with a written record of every fix.',
    eyebrow: 'GoHighLevel Support',
    h1: 'GoHighLevel Support: Someone Who Knows Your Account',
    heroText: 'When a workflow stops, a calendar double-books, or emails go to spam, I find the cause, fix it, and write down what changed. Book a one-off fix or ongoing maintenance.',
    cta: 'Get GoHighLevel Help',
    whatHeading: 'What kind of GoHighLevel support do you need?',
    what: [
      'There are two kinds. HighLevel’s own support team helps with the platform: logins, billing, bugs, and how a feature works. Independent GoHighLevel support helps with your account: why your workflow skipped a lead, why your reports look wrong, and how to change a funnel without breaking the follow-up.',
      'I provide the second kind. I am not HighLevel, and I can’t fix an outage on their side. What I can do is tell you quickly which of the two you are dealing with.',
    ],
    forYou: [
      'The person who built your account has gone',
      'Something broke and you can’t see why',
      'Small changes keep sitting on your to-do list',
      'You run client accounts and need a second pair of hands',
    ],
    includedHeading: 'What GoHighLevel support includes',
    includedIntro: 'Use it for one problem or as a monthly routine.',
    included: [
      { title: 'Workflow fixes', body: 'Find why contacts got stuck, skipped a step, or received the wrong message, using the workflow’s own logs.' },
      { title: 'Calendar problems', body: 'Sync issues, wrong time zones, double bookings, and missing confirmations.' },
      { title: 'Email deliverability', body: 'Check domain records, bounces, complaints, and list quality.' },
      { title: 'Texting errors', body: 'Undelivered messages, A2P registration status, and number setup.' },
      { title: 'Small builds', body: 'New forms, edited funnels, extra fields, and changed messages.' },
      { title: 'Monthly review', body: 'A short check of active workflows, failed steps, unassigned leads, and usage spend.' },
    ],
    process: [
      { title: 'Describe it', body: 'Send what happened, one example contact, and when it last worked.' },
      { title: 'Diagnose', body: 'I trace that contact through the account and find the cause.' },
      { title: 'Fix and test', body: 'I make the smallest change that solves it and test the result.' },
      { title: 'Record', body: 'You get a plain note of the cause, the change, and how to avoid it.' },
    ],
    body: `## Quick checks before you ask for help

You may be able to solve it in five minutes. Try these first.

| Problem | Check this first |
| Workflow didn’t run | Is it published, not only saved? Does the contact match the trigger filter? |
| Texts not delivered | Is your A2P campaign approved and linked to the number? Is the wallet funded? |
| Emails in spam | Are you sending from your own domain, with SPF, DKIM, and DMARC in place? |
| Duplicate contacts | Is “Allow Duplicate Contact” switched on? |
| Two messages sent | Does another workflow start from the same form or tag? |
| Whole platform is slow | Check HighLevel’s status page before changing anything |

## One-off fix or monthly maintenance?

A one-off fix suits an account that is mostly healthy with one clear problem. Monthly maintenance suits an account that changes: new offers, new staff, new campaigns. If I keep fixing the same area, I will tell you it needs a proper [audit](/services/gohighlevel-audit) and not another patch.

If what you need is routine work, such as uploading contacts and scheduling posts, a [GoHighLevel virtual assistant](/services/gohighlevel-virtual-assistant) is the better fit.

## Keep control of your account

Add helpers as users with the permissions they need, and never share your owner login. Remove access when the work ends. HighLevel separates agency-level and sub-account-level roles, so there is rarely a reason to give anyone the keys to everything.`,
    related: [
      { label: 'GoHighLevel audit', href: '/services/gohighlevel-audit' },
      { label: 'GoHighLevel expert', href: '/services/gohighlevel-expert' },
      { label: 'GoHighLevel automation', href: '/services/gohighlevel-automation' },
    ],
    faqs: [
      { q: 'Are you the official GoHighLevel support team?', a: 'No. I am an independent specialist. For billing, logins, or platform bugs, contact HighLevel through the help option in your account. I help with how your own account is built.' },
      { q: 'Do you offer one-time GoHighLevel fixes?', a: 'Yes. Describe the problem and I will tell you whether it is a quick fix or a sign of something larger, with the price agreed before I start.' },
      { q: 'Can you support my agency’s client accounts?', a: 'Yes. I can work inside client sub-accounts under your direction. See the white-label GoHighLevel page for how that works.' },
      { q: 'What access do you need?', a: 'A user login for the sub-account with the problem, with enough permission to view and edit the affected parts. You can remove it as soon as the work is done.' },
    ],
  },
  {
    slug: 'gohighlevel-audit',
    name: 'GoHighLevel Audit',
    title: 'GoHighLevel Audit: Find What Is Leaking Leads',
    description: 'A GoHighLevel audit checks your workflows, pipelines, forms, calendars, email domain, texting setup, and reports, then ranks the problems by how many leads they cost you.',
    eyebrow: 'GoHighLevel Audit',
    h1: 'GoHighLevel Audit: Find What Is Broken Before You Build More',
    heroText: 'I go through your GoHighLevel account, follow real leads from first click to booking, and give you a ranked list of what is leaking, what is risky, and what to leave alone.',
    cta: 'Audit My Account',
    whatHeading: 'What is a GoHighLevel audit?',
    what: [
      'A GoHighLevel audit is a structured review of your account. It checks whether every lead source reaches the CRM, whether workflows do what people think they do, whether messages can be delivered, and whether reports can be trusted.',
      'You get written findings, not a sales call. Each finding says what is wrong, how I know, what it affects, and how hard it is to fix. You can hand the list to anyone.',
    ],
    forYou: [
      'You inherited an account and don’t trust it',
      'You are paying for ads and can’t see which ones bring customers',
      'You are about to hire someone to build more',
      'You want to cut usage costs without breaking anything',
    ],
    includedHeading: 'What I check in a GoHighLevel audit',
    includedIntro: 'Six areas, each with evidence from your own account.',
    included: [
      { title: 'Lead capture', body: 'Every form, ad, phone number, chat widget, and calendar, tested to confirm it creates a contact with a source.' },
      { title: 'Workflows', body: 'What is published, what never runs, what overlaps, and what has no exit.' },
      { title: 'Pipeline and data', body: 'Stage definitions, stuck opportunities, lost reasons, duplicate contacts, and unused fields.' },
      { title: 'Messages', body: 'Sending domain, authentication, A2P status, opt-out handling, and error rates.' },
      { title: 'Access and risk', body: 'Who has admin rights, old users, and connected apps nobody remembers.' },
      { title: 'Reports and cost', body: 'Whether the numbers match reality, and what you spend on usage and add-ons.' },
    ],
    process: [
      { title: 'Access', body: 'You add me as a user. I look but don’t change anything.' },
      { title: 'Trace', body: 'I follow a sample of recent leads from each source through the account.' },
      { title: 'Score', body: 'I rank each finding by impact and effort.' },
      { title: 'Report', body: 'You get the written report and a walkthrough to ask questions.' },
    ],
    body: `## Run a mini audit yourself

Set aside 30 minutes and answer these five questions. They will tell you whether you need a full audit.

1. Submit your own website form. Did a contact appear, with the right source, and did you get a reply?
2. Call your number and don’t answer it. Did the missed call text arrive?
3. Open your workflow list. Can you say what each published workflow does?
4. Look at your oldest open opportunities. Is anyone actually working on them?
5. Pick last month’s bookings. Can you tell where each one came from?

If you answered “no” or “I’m not sure” to two or more, more automation won’t help yet. The foundation needs attention first.

## What a useful finding looks like

Compare these two lines:

- **Weak:** “Your workflows need optimisation.”
- **Useful:** “The contact form on the pricing page sends an email but has no workflow attached, so those enquiries never reach the pipeline. Fix: add the form to the new-lead trigger. Effort: small.”

Ask any auditor for a sample in the second style. If the findings can’t be checked, they can’t be fixed.

## What happens after the audit

Nothing, unless you want it to. Some owners give the list to their own team. Others ask me to handle it as [GoHighLevel support](/services/gohighlevel-support) or a wider [setup project](/services/gohighlevel-setup).`,
    related: [
      { label: 'GoHighLevel consultant', href: '/services/gohighlevel-consultant' },
      { label: 'GoHighLevel support', href: '/services/gohighlevel-support' },
      { label: 'GoHighLevel expert', href: '/services/gohighlevel-expert' },
    ],
    faqs: [
      { q: 'What does a GoHighLevel audit include?', a: 'Lead capture, workflows, pipelines and data quality, email and text delivery, user access, and reporting. You receive a written list of findings ranked by impact and effort.' },
      { q: 'Will you change anything in my account during the audit?', a: 'No. The audit is a review. I may submit clearly marked test contacts with your permission, and any fixes are agreed separately.' },
      { q: 'How often should I audit a GoHighLevel account?', a: 'Once a year is sensible for a stable account, and also before a large ad campaign, after a staff change, or before someone new starts building.' },
      { q: 'Can you audit accounts for my agency’s clients?', a: 'Yes. I can audit client sub-accounts and write the report for you to present under your own brand.' },
    ],
  },
  {
    slug: 'gohighlevel-migration',
    name: 'GoHighLevel Migration',
    title: 'GoHighLevel Migration from HubSpot, Keap, and More',
    description: 'GoHighLevel migration service: move contacts, opportunities, tags, and automations from HubSpot, Keap, ActiveCampaign, or spreadsheets with a field map, test import, and record counts.',
    eyebrow: 'GoHighLevel Migration',
    h1: 'GoHighLevel Migration: Move Your CRM Without Losing the Logic',
    heroText: 'I move your contacts, deals, and follow-up into GoHighLevel, check the counts against the old system, and rebuild the automations that still matter.',
    cta: 'Plan My Migration',
    whatHeading: 'What moves to GoHighLevel, and what doesn’t?',
    what: [
      'Contacts, custom fields, tags, and opportunities can move by CSV import. Automations, forms, landing pages, and email templates can’t be copied between platforms, so they are rebuilt. Conversation history and file attachments need a separate decision, because a standard contact import doesn’t carry them.',
      'That is why a GoHighLevel migration is more than an export. The data is the easy half. The hard half is the logic: why a lead went to one person and not another, and which of your old automations are still worth having.',
    ],
    forYou: [
      'Your current CRM costs more than you use',
      'You want booking, texting, funnels, and the CRM in one place',
      'Your data is spread across a CRM, spreadsheets, and an email tool',
      'You can’t afford for leads to go missing during the switch',
    ],
    includedHeading: 'What the GoHighLevel migration service includes',
    includedIntro: 'Each step leaves something you can check.',
    included: [
      { title: 'Inventory', body: 'A list of every record type, form, automation, and integration in the old system.' },
      { title: 'Field map', body: 'Each old field matched to a GoHighLevel field, merged, or deliberately left behind.' },
      { title: 'Data clean-up', body: 'Duplicates, dead emails, inconsistent phone formats, and old tags fixed before import.' },
      { title: 'Test import', body: 'A small batch first, checked by someone on your team who knows the customers.' },
      { title: 'Automation rebuild', body: 'The workflows you still need, rebuilt for how GoHighLevel works.' },
      { title: 'Cutover and checks', body: 'Forms and numbers switched in a set order, then counts compared with the source.' },
    ],
    process: [
      { title: 'Export', body: 'I take a full export of the old system and keep it safe with you.' },
      { title: 'Map and clean', body: 'We agree what moves, what merges, and what stays behind.' },
      { title: 'Import', body: 'A test batch, then the full import, with totals checked each time.' },
      { title: 'Switch', body: 'Both systems stay available until you are sure nothing is missing.' },
    ],
    body: `## GoHighLevel import rules that catch people out

HighLevel’s help page for contact imports sets a few limits. Knowing them first saves a failed import:

- Only .csv files work. Excel and Google Sheets files have to be exported first.
- The file must be under 30 MB, with one sheet and a header row.
- Every row needs at least a name, an email, or a phone number.
- Custom fields must already exist in GoHighLevel before you import into them.
- Only an admin user can run the import.
- Updates match on contact ID, then email, then phone. CSV imports merge matching contacts whatever your duplicate setting is.

([HighLevel: importing contacts](https://help.gohighlevel.com/support/solutions/articles/155000004432))

## Moving from HubSpot, Keap, or ActiveCampaign

| From | Usually straightforward | Needs thought |
| HubSpot | Contacts, deals, properties | Company-to-contact links, lifecycle stages, reports |
| Keap | Contacts, tags | Campaign builder sequences, order history |
| ActiveCampaign | Contacts, tags, lists | Automations with many branches, lead scores |
| Pipedrive | People, deals, stages | Activities and notes |
| Spreadsheets | Names, emails, phones | Missing consent records and mixed formats |

## Don’t skip consent

Permission to email or text someone is data too. If your old system shows how and when a contact opted in, bring that across. If it shows they opted out, bring that across first, so your first GoHighLevel campaign doesn’t message people who asked you to stop.

Moving between two other platforms? See [CRM migration](/services/crm-migration).`,
    related: [
      { label: 'CRM migration', href: '/services/crm-migration' },
      { label: 'GoHighLevel setup', href: '/services/gohighlevel-setup' },
      { label: 'GoHighLevel pricing', href: '/blog/gohighlevel-pricing' },
    ],
    faqs: [
      { q: 'Can I migrate from HubSpot to GoHighLevel?', a: 'Yes. Contacts and deals export to CSV and import into GoHighLevel. Workflows, forms, and reports have to be rebuilt, which is a good time to drop the ones you no longer use.' },
      { q: 'Will I lose data when I migrate to GoHighLevel?', a: 'You shouldn’t if you keep a full export, test with a small batch, and compare the record counts. Some history, such as old email conversations, may stay in the archive instead of moving.' },
      { q: 'Will my leads be interrupted during the switch?', a: 'The plan is to avoid that. The old system keeps running while the new one is tested, then forms, calendars, and phone numbers are switched one at a time.' },
      { q: 'Can automations be transferred to GoHighLevel?', a: 'Not from another CRM. They are rebuilt by hand. Between two GoHighLevel accounts, a snapshot can copy workflows, forms, pipelines, and templates.' },
      { q: 'How long does a GoHighLevel migration take?', a: 'It depends on the number of records, automations, and integrations, and how clean the data is. You get a timeline after the inventory, when the real size of the job is known.' },
    ],
  },
  {
    slug: 'gohighlevel-integration',
    name: 'GoHighLevel Integration',
    title: 'GoHighLevel Integration: Connect Your Other Tools',
    description: 'GoHighLevel integration with WordPress, Shopify, QuickBooks, WhatsApp, Google Calendar, and industry software through native connectors, webhooks, Zapier, Make, n8n, or the API.',
    eyebrow: 'GoHighLevel Integration',
    h1: 'GoHighLevel Integration: Make Your Tools Share the Same Data',
    heroText: 'I connect GoHighLevel to the software you already use, so leads, payments, and job updates move on their own and your team stops copying and pasting.',
    cta: 'Connect My Tools',
    whatHeading: 'How does GoHighLevel integrate with other software?',
    what: [
      'There are four ways to connect GoHighLevel: a native integration or marketplace app, a webhook inside a workflow, an automation tool such as Zapier, Make, or n8n, or custom code using the API. The right one is the simplest that handles your data reliably.',
      'The connection itself is rarely the hard part. The hard part is agreeing which system is right when two disagree, what happens when one is offline, and who finds out when a record fails to sync.',
    ],
    forYou: [
      'Someone on your team types the same customer into two systems',
      'Payments, jobs, or orders don’t show up in the CRM',
      'An existing Zap breaks often and nobody notices',
      'Your industry software has no GoHighLevel app',
    ],
    includedHeading: 'GoHighLevel integrations I can help with',
    includedIntro: 'If your tool has an API, a webhook, or a Zapier app, it can usually be connected.',
    included: [
      { title: 'Websites and forms', body: 'WordPress, Webflow, or custom sites sending enquiries into the right pipeline with the source attached.' },
      { title: 'Calendars and meetings', body: 'Google Calendar, Outlook, and video calls, so availability is correct everywhere.' },
      { title: 'Payments and accounting', body: 'Stripe, PayPal, and QuickBooks events that update the contact and start the next step.' },
      { title: 'Ecommerce', body: 'Shopify or WooCommerce customers and orders for follow-up, reviews, and repeat sales.' },
      { title: 'Messaging', body: 'WhatsApp, Facebook, and Instagram conversations in one inbox.' },
      { title: 'AI tools', body: 'Voice agents, chatbots, and AI models that read and update the CRM safely.' },
    ],
    process: [
      { title: 'Map the data', body: 'Which fields move, in which direction, and which system wins a conflict.' },
      { title: 'Choose the route', body: 'Native app, webhook, automation tool, or API, with the running cost of each.' },
      { title: 'Build and break', body: 'I test missing fields, duplicates, and failed requests, not only the happy path.' },
      { title: 'Monitor', body: 'Failures trigger an alert, and you get a page that explains the setup.' },
    ],
    body: `## Which integration method should you use?

| Method | Best for | Trade-off |
| Native app | Popular tools with a supported connector | You get only the fields and events it offers |
| Webhook | Sending data out when something happens | You handle errors on the receiving side |
| Zapier | Simple links between common apps | Cost rises with the number of tasks |
| Make or n8n | Multi-step logic and data clean-up | Needs someone who understands the scenario |
| Custom API | High volume or unusual systems | Needs development and maintenance |

API access depends on your HighLevel plan, so check that before you plan a custom build. The current pricing page lists basic API access from the Unlimited plan.

## Two-way sync needs a referee

If both systems can edit a customer’s phone number, what happens when they disagree? Without a rule, the last update wins, and sometimes that is the wrong one. I set an owner for each field. For example, your job software might own the address while GoHighLevel owns the marketing consent.

Loops are the other classic problem: system A updates B, B updates A, and the same record bounces between them. A simple “last updated by” marker stops it.

## Can you connect GoHighLevel to Claude or ChatGPT?

Yes. AI assistants can work with GoHighLevel through its API and connectors. Decide what the AI is allowed to change before you connect it. Reading contacts is low risk. Sending messages or deleting records should need approval.`,
    related: [
      { label: 'API integration', href: '/services/api-integration' },
      { label: 'Zapier automation', href: '/services/zapier-automation' },
      { label: 'WhatsApp automation', href: '/services/whatsapp-automation' },
      { label: 'Vapi integration', href: '/services/vapi-integration' },
    ],
    faqs: [
      { q: 'Does GoHighLevel integrate with WordPress?', a: 'Yes. You can embed GoHighLevel forms, calendars, and chat on a WordPress site, or send an existing form’s entries to GoHighLevel with a webhook or an automation tool.' },
      { q: 'Does GoHighLevel integrate with Zapier?', a: 'Yes. Zapier can create and update contacts, add opportunities, and start actions in other apps. It suits simple, low-volume connections.' },
      { q: 'Can GoHighLevel connect to QuickBooks?', a: 'Yes, through available apps or an automation tool. First decide whether you need invoices, payments, or customers to sync, because each one has a different setup.' },
      { q: 'What if my software has no GoHighLevel integration?', a: 'If it offers an API, webhooks, or scheduled exports, a custom connection is usually possible. I check that before quoting.' },
    ],
  },
  {
    slug: 'gohighlevel-snapshot',
    name: 'GoHighLevel Snapshots',
    title: 'Custom GoHighLevel Snapshots for Agencies',
    description: 'Custom GoHighLevel snapshot design for agencies: tested pipelines, workflows, funnels, calendars, and templates you can load into every new client sub-account, with an onboarding checklist.',
    eyebrow: 'GoHighLevel Snapshot',
    h1: 'Custom GoHighLevel Snapshots You Can Load for Every Client',
    heroText: 'I turn your best client build into a clean, documented snapshot, so a new sub-account starts with a tested system instead of a blank screen.',
    cta: 'Build My Snapshot',
    whatHeading: 'What is a GoHighLevel snapshot?',
    what: [
      'A GoHighLevel snapshot is a reusable copy of a sub-account’s setup. It can include workflows, pipelines, funnels, websites, forms, calendars, custom fields, custom values, tags, and email templates. You load it into a new or existing sub-account to skip the repeated building.',
      'A snapshot copies the setup, not the customers. Contacts, conversations, appointments, and connected accounts such as Stripe don’t transfer, so every client still needs a proper onboarding.',
    ],
    forYou: [
      'You rebuild the same account for every new client',
      'Your team delivers a slightly different system each time',
      'You serve one niche and want a package you can sell',
      'You bought a snapshot and it doesn’t fit how your clients work',
    ],
    includedHeading: 'What goes into a custom snapshot',
    includedIntro: 'Everything is built in a clean master account and tested before it is shared.',
    included: [
      { title: 'Niche pipeline', body: 'Stages, fields, and lost reasons written in your client’s language.' },
      { title: 'Core workflows', body: 'New lead, booking, reminder, no-show, nurture, and review request.' },
      { title: 'Funnels and forms', body: 'Pages and forms with placeholders, ready for the client’s branding.' },
      { title: 'Custom values', body: 'Business name, phone, links, and offers set once and used everywhere.' },
      { title: 'Message templates', body: 'Email and SMS copy your team can edit without touching the logic.' },
      { title: 'Onboarding checklist', body: 'The steps a snapshot can’t do: domains, numbers, A2P, payments, and testing.' },
    ],
    process: [
      { title: 'Choose the model', body: 'We pick the client build that works best and list what should be standard.' },
      { title: 'Clean it', body: 'I rebuild it in a master account without client names, old tests, or dead workflows.' },
      { title: 'Test it', body: 'I load it into an empty sub-account and run through it as a new client would.' },
      { title: 'Document it', body: 'You get the checklist, a naming guide, and version notes.' },
    ],
    body: `## What a snapshot copies, and what it leaves behind

This comes from HighLevel’s own snapshot guide, checked in December 2026.

| Copies | Doesn’t copy |
| Workflows, triggers, and campaigns | Contacts and smart-list members |
| Funnels, websites, and blogs | Conversations and message history |
| Forms, surveys, and calendars | Appointments |
| Pipelines, custom fields, and tags | Stripe and other connected accounts |
| Email templates and custom values | Phone numbers assigned to voice agents |
| Conversation AI and Voice AI agents | Reviews and reputation data |

([HighLevel: snapshots overview](https://help.gohighlevel.com/support/solutions/articles/48000982511))

## Free and paid snapshots: worth it?

Free GoHighLevel snapshots and marketplace templates are useful for ideas. The trouble starts when you load one straight into a live account. You get workflows you didn’t choose, tags that clash with yours, and copy written for someone else’s customers.

If you buy one, load it into an empty test sub-account first. Read every workflow. Keep the parts you understand and delete the rest.

## Plan for updates

Snapshots don’t update clients on their own. If you improve the master, you have to refresh the snapshot and push it, and you choose whether to overwrite or skip conflicts. So keep version notes and decide early which parts clients may edit. Overwriting a client’s edited message is a bad way to find out they changed it.`,
    related: [
      { label: 'White-label GoHighLevel for agencies', href: '/services/gohighlevel-white-label' },
      { label: 'GoHighLevel SaaS mode', href: '/services/gohighlevel-saas-mode' },
      { label: 'GoHighLevel setup', href: '/services/gohighlevel-setup' },
    ],
    faqs: [
      { q: 'Does a GoHighLevel snapshot include contacts?', a: 'No. Snapshots copy configuration such as workflows, funnels, and fields. Contacts, conversations, and appointments stay in the original account.' },
      { q: 'Can I sell my GoHighLevel snapshot?', a: 'Many agencies do, either directly or through HighLevel’s marketplace. Make sure you own the copy, images, and templates inside it before you sell it.' },
      { q: 'Will loading a snapshot delete my existing setup?', a: 'HighLevel says loading a snapshot doesn’t delete contacts. If items conflict, you choose whether to override or skip them, so review that screen carefully.' },
      { q: 'How many snapshots do I need?', a: 'Usually one per niche. One strong snapshot with custom values is easier to maintain than ten small variations.' },
    ],
  },
  {
    slug: 'gohighlevel-saas-mode',
    name: 'GoHighLevel SaaS Mode Setup',
    title: 'GoHighLevel SaaS Mode: White Label SaaS Setup',
    description: 'GoHighLevel SaaS mode setup for agencies: white-label domain, SaaS configurator plans, Stripe billing, rebilling, snapshots, and client onboarding, so you can sell software under your brand.',
    eyebrow: 'GoHighLevel White Label SaaS',
    h1: 'GoHighLevel SaaS Mode: Sell Software Under Your Own Brand',
    heroText: 'I set up the technical side of a white-label GoHighLevel SaaS: your domain, plans, Stripe, rebilling, and the onboarding that turns a sign-up into an active client.',
    cta: 'Set Up My SaaS',
    whatHeading: 'What is GoHighLevel SaaS mode?',
    what: [
      'GoHighLevel SaaS mode lets an agency sell HighLevel as its own software. You create plans, customers subscribe through Stripe, and a sub-account is created for them automatically with your branding and snapshot. You can also rebill usage such as texts and email with a markup.',
      'SaaS mode is part of HighLevel’s $497 a month Founder plan, which used to be called Agency Pro. White-labelling the web app doesn’t need that plan. If you only want clients to log in at your domain, the $297 Unlimited plan may be enough.',
    ],
    forYou: [
      'You already have clients in one niche with the same problem',
      'You want recurring revenue that isn’t tied to your hours',
      'You have a snapshot that works and want to package it',
      'You started SaaS setup and got stuck at billing or onboarding',
    ],
    includedHeading: 'What the white-label SaaS setup includes',
    includedIntro: 'The aim is simple: someone can buy, log in, and get a result without a call from you.',
    included: [
      { title: 'Branding', body: 'Logo, colours, and a login address on your domain, such as app.yourbrand.com.' },
      { title: 'SaaS configurator', body: 'Two or three clear plans, with the features and limits set for each.' },
      { title: 'Stripe billing', body: 'Your Stripe account connected, with trials, upgrades, and failed payments tested.' },
      { title: 'Usage rebilling', body: 'Phone, email, and AI usage charged to the client at a markup you choose.' },
      { title: 'Master snapshot', body: 'The niche system each new account receives on sign-up.' },
      { title: 'Onboarding workflows', body: 'Welcome messages, setup tasks, and an alert when someone gets stuck.' },
    ],
    process: [
      { title: 'Check the offer', body: 'We define who it is for and the one result the software gives them.' },
      { title: 'Set it up', body: 'I configure branding, plans, billing, and the snapshot.' },
      { title: 'Buy it ourselves', body: 'We go through checkout as a customer and fix every confusing step.' },
      { title: 'Launch small', body: 'Start with a few existing clients and learn from their questions.' },
    ],
    body: `## Unlimited or Founder: which plan do you need?

| You want to | Plan |
| Manage client accounts for them | Unlimited, $297 a month |
| Let clients log in at your own domain | Unlimited, $297 a month |
| Rebill usage at cost | Unlimited, $297 a month |
| Sell self-service subscriptions (SaaS mode) | Founder, $497 a month |
| Rebill usage with a markup | Founder, $497 a month |
| A mobile app with your own name on it | An add-on, $497 a month |

Prices are from [HighLevel’s pricing page](https://www.gohighlevel.com/pricing) and help centre on 11 December 2026. Check them again before you buy.

## The software is not the business

This is the part most SaaS mode tutorials leave out. HighLevel gives you the platform. It doesn’t give you customers, support, or a reason to choose you over HighLevel itself.

Ask three questions before you pay for the higher plan:

1. **Who answers when a client’s text doesn’t send?** With a white-label product, that is you.
2. **Who handles each client’s A2P registration?** Every business that texts US numbers needs its own.
3. **Why would they stay in month four?** Clients keep software that already runs part of their day. They cancel an empty dashboard.

I would rather you sign three existing clients by hand and prove they stay than launch to strangers. If nobody in your current client list wants it, the setup isn’t the thing to fix.

I don’t promise revenue figures. They depend on your niche, your price, and your support.`,
    related: [
      { label: 'GoHighLevel snapshots', href: '/services/gohighlevel-snapshot' },
      { label: 'White-label GoHighLevel for agencies', href: '/services/gohighlevel-white-label' },
      { label: 'GoHighLevel pricing', href: '/blog/gohighlevel-pricing' },
    ],
    faqs: [
      { q: 'How much does GoHighLevel SaaS mode cost?', a: 'SaaS mode is included in HighLevel’s Founder plan at $497 a month (checked 11 December 2026). Usage for calls, texts, email, and AI is extra, and you can rebill it to your clients.' },
      { q: 'What is the difference between white label and SaaS mode?', a: 'White label means your branding and domain appear on the platform. SaaS mode adds automatic plans, billing, and account creation so people can subscribe on their own.' },
      { q: 'Can clients see that it is GoHighLevel?', a: 'With a white-label domain and your logo, clients see your brand when they log in to the web app. Some emails, help pages, and mobile apps need extra setup or add-ons to match.' },
      { q: 'Do I need Stripe for GoHighLevel SaaS mode?', a: 'Yes. You connect your own Stripe account, and clients add their own card for the subscription and usage.' },
    ],
  },
  {
    slug: 'gohighlevel-white-label',
    name: 'White-Label GoHighLevel Services for Agencies',
    title: 'White Label GoHighLevel Services for Agencies',
    description: 'White label GoHighLevel fulfilment for agencies: client setups, workflows, funnels, and support done under your brand, with clear scope, quality checks, and no contact with your clients unless you ask.',
    eyebrow: 'White Label for Agencies',
    h1: 'White-Label GoHighLevel Work, Delivered Under Your Agency’s Name',
    heroText: 'You keep the client. I do the GoHighLevel build in the background: setups, workflows, funnels, and fixes, checked and documented so your team can present them as its own.',
    cta: 'Talk About Partnering',
    whatHeading: 'What is white-label GoHighLevel fulfilment?',
    what: [
      'White-label GoHighLevel fulfilment means your agency sells the service and a specialist delivers it under your brand. Your client deals with you. The specialist works inside the sub-account, follows your process, and stays out of sight.',
      'This is about people, not software. If you want to sell HighLevel itself as a subscription with your logo on it, that is SaaS mode. Plenty of agencies use both.',
    ],
    forYou: [
      'You sell GoHighLevel projects faster than you can build them',
      'You want to offer CRM and automation without hiring full time',
      'Your last freelancer disappeared halfway through a build',
      'You need overflow help in busy months only',
    ],
    includedHeading: 'White-label GoHighLevel services',
    includedIntro: 'Send one task or a whole client build.',
    included: [
      { title: 'Client account builds', body: 'Full sub-account setup from your snapshot or from scratch.' },
      { title: 'Workflow and funnel builds', body: 'Automations, landing pages, forms, and calendars to your brief.' },
      { title: 'Fixes and clean-ups', body: 'Repairs on accounts you inherited from another agency.' },
      { title: 'Audits in your template', body: 'Findings written so you can present them to the client.' },
      { title: 'Snapshot production', body: 'Your best build turned into a repeatable package.' },
      { title: 'Handover notes', body: 'Plain documentation your account manager can forward.' },
    ],
    process: [
      { title: 'Agree terms', body: 'Confidentiality, ownership, communication, and who approves what, in writing.' },
      { title: 'Pilot', body: 'One small, real task so you can judge the quality before trusting me with more.' },
      { title: 'Deliver', body: 'Work happens in the client’s sub-account, through a user you control.' },
      { title: 'Review', body: 'You approve before the client sees anything.' },
    ],
    body: `## What to agree before you outsource GoHighLevel work

Whoever you hire, get these answers in writing first:

- **Ownership:** does the agency own the workflows, pages, and copy once they are paid for?
- **Client contact:** can the specialist ever speak to your client, and under which name?
- **Access:** which permissions do they get, and who removes them?
- **Changes:** what counts as a revision, and what counts as new work?
- **Bugs:** who fixes a workflow that fails two weeks later, and who pays?
- **Reuse:** may they use your snapshot or ideas for another agency?

My answers are simple: you own what you pay for, I don’t contact your clients unless you ask me to, and I don’t reuse your work.

## A good brief saves both of us money

You don’t need a long document. One page that covers this is enough:

1. What the client sells and who buys it
2. Where their leads come from today
3. What should happen in the first five minutes after an enquiry
4. Which tools have to stay connected
5. What “done” looks like, and the date you promised the client

## How this compares with hiring

| Option | Suits | Main risk |
| In-house specialist | Steady monthly volume | Salary during quiet months |
| Marketplace freelancer | One small, clear task | Quality varies and they may not stay |
| White-label partner | Regular work with changing volume | You depend on their standards, so run a pilot |
| [Virtual assistant](/services/gohighlevel-virtual-assistant) | Routine updates | Not suited to system design |`,
    related: [
      { label: 'GoHighLevel snapshots', href: '/services/gohighlevel-snapshot' },
      { label: 'GoHighLevel SaaS mode', href: '/services/gohighlevel-saas-mode' },
      { label: 'GoHighLevel virtual assistant', href: '/services/gohighlevel-virtual-assistant' },
      { label: 'White label SEO', href: '/blog/white-label-seo' },
    ],
    faqs: [
      { q: 'Will my clients know you did the work?', a: 'Not from me. I work in the account as a user you name, I don’t contact your clients unless you ask, and I don’t publish the work without your permission.' },
      { q: 'Do you sign an NDA?', a: 'Yes, I am happy to sign a reasonable confidentiality agreement before we share client details.' },
      { q: 'Is there a minimum monthly commitment?', a: 'No. Start with a pilot task. If you send regular work, we can agree set monthly capacity so your deadlines are protected.' },
      { q: 'Who owns the GoHighLevel build?', a: 'Your agency, or your client if that is what your contract says, once the work is paid for.' },
    ],
  },
  {
    slug: 'gohighlevel-courses',
    name: 'GoHighLevel Courses and Client Onboarding',
    title: 'GoHighLevel Course Builder and Onboarding Setup',
    description: 'GoHighLevel course and membership setup: course structure, modules, access, payments, reminder emails, and client onboarding portals built with the GoHighLevel course builder.',
    eyebrow: 'GoHighLevel Courses',
    h1: 'GoHighLevel Courses and Onboarding Portals, Set Up for You',
    heroText: 'I build your course, membership, or client onboarding inside GoHighLevel, so people get access the moment they pay or sign, and a nudge when they stop.',
    cta: 'Set Up My Course',
    whatHeading: 'Can you host a course on GoHighLevel?',
    what: [
      'Yes. GoHighLevel has a course and membership builder with modules, lessons, video, files, and a member login. Because it sits next to the CRM, a payment or a new deal can give access automatically, and progress can start a follow-up message.',
      'It works well for two jobs: selling a course or membership, and onboarding new clients so they stop asking the same ten questions. The structure matters more than the tool in both.',
    ],
    forYou: [
      'You have course content but no simple way to sell and deliver it',
      'You send every new client the same documents by hand',
      'Students pay, log in once, and never come back',
      'You want courses, payments, and email in one place',
    ],
    includedHeading: 'What the course setup includes',
    includedIntro: 'You bring the knowledge. I set up everything around it.',
    included: [
      { title: 'Course structure', body: 'Modules and short lessons ordered around one result for the student.' },
      { title: 'Course portal', body: 'A branded member area on your domain with clear navigation.' },
      { title: 'Offers and payments', body: 'One-time, instalment, or subscription access through your payment provider.' },
      { title: 'Access rules', body: 'Who gets what and when, including lessons released over time and refunds.' },
      { title: 'Progress messages', body: 'Welcome, reminder, and completion emails tied to what the student has done.' },
      { title: 'Client onboarding', body: 'Welcome steps, forms, file requests, and a kickoff booking in one place.' },
    ],
    process: [
      { title: 'Outline', body: 'We agree the outcome and cut anything that doesn’t lead to it.' },
      { title: 'Set up', body: 'I build the portal, offers, access, and messages.' },
      { title: 'Try it', body: 'We buy the course with a test account and complete a module on a phone.' },
      { title: 'Open', body: 'Start with a small group, then improve the lessons where people get stuck.' },
    ],
    body: `## Course or client onboarding? The setup is different

| | Paid course | Client onboarding |
| Starts when | Payment succeeds | Contract is signed or deal is won |
| Goal | Student finishes and gets a result | You have everything needed to begin |
| Keep it | As long as the result needs | As short as possible |
| Main message | Encouragement and next lesson | Reminder of the missing item |
| Measure | Completion and results | Days from signing to start |

## How to get more people to finish

People rarely leave because the videos aren’t polished. They leave because they don’t know what to do next, or the first win takes too long.

- Put a small, real result in the first lesson
- Keep each video to one idea
- End every lesson with one action
- Send a reminder based on progress, not on the calendar
- Offer one live question session, because it gives people a date to catch up by

I teach live classes myself, so I build from the student’s side of the screen. You can see how I run [my own training](/training).

## When GoHighLevel isn’t the right course platform

If you need graded exams, formal certificates with compliance records, or complex course catalogues, a dedicated learning platform may suit you better. You can still use GoHighLevel for the sales page, payments, and follow-up, and connect the two.`,
    related: [
      { label: 'Training with Usman', href: '/training' },
      { label: 'Sales funnel builder', href: '/services/sales-funnel-builder' },
      { label: 'GoHighLevel setup', href: '/services/gohighlevel-setup' },
    ],
    faqs: [
      { q: 'Does GoHighLevel have a course builder?', a: 'Yes. Courses and communities are listed as core features on HighLevel’s pricing page, so you don’t need a separate course platform for most simple programmes.' },
      { q: 'Can students get access automatically after payment?', a: 'Yes. The purchase can grant access to the right offer and send the login details without anyone stepping in.' },
      { q: 'Can I move my course from Kajabi or Teachable to GoHighLevel?', a: 'Yes, but videos, files, and lesson text are normally downloaded and rebuilt. Student accounts and progress need a plan before you switch.' },
      { q: 'Do you teach a GoHighLevel course too?', a: 'Yes. GoHighLevel is one of the six skills in my live online training. This page is about building a course for your own business.' },
    ],
  },
  {
    slug: 'gohighlevel-virtual-assistant',
    name: 'GoHighLevel Virtual Assistant Services',
    title: 'GoHighLevel Virtual Assistant Services',
    description: 'GoHighLevel virtual assistant services for busy owners and agencies: contact updates, pipeline checks, campaign scheduling, calendar management, and weekly reports inside your HighLevel account.',
    eyebrow: 'GoHighLevel Virtual Assistant',
    h1: 'GoHighLevel Virtual Assistant Services for the Weekly Work',
    heroText: 'Keep your GoHighLevel account clean and current without doing it yourself: contacts, pipeline, campaigns, calendars, and a short weekly report on what needs your attention.',
    cta: 'Get Weekly GoHighLevel Help',
    whatHeading: 'What does a GoHighLevel virtual assistant do?',
    what: [
      'A GoHighLevel virtual assistant handles the regular work inside your account: importing contacts, updating opportunities, scheduling emails and social posts, editing pages, checking that workflows ran, and reporting what changed.',
      'The role works best when the system already exists. An assistant keeps a good account running. They shouldn’t be asked to design your sales process or rebuild broken automations. That is expert work, and mixing the two is why many VA hires disappoint.',
    ],
    forYou: [
      'You log in to fix small things every evening',
      'Your pipeline is always two weeks out of date',
      'Campaigns are late because nobody has time to schedule them',
      'You don’t have enough work for a full-time hire',
    ],
    includedHeading: 'Tasks a GoHighLevel VA can take on',
    includedIntro: 'We start with a short task list and add to it once the routine works.',
    included: [
      { title: 'Contact management', body: 'Imports, tagging, duplicate checks, and missing details.' },
      { title: 'Pipeline updates', body: 'Moving deals, chasing stale ones, and flagging leads with no owner.' },
      { title: 'Campaign scheduling', body: 'Loading approved emails, texts, and social posts on time.' },
      { title: 'Calendars', body: 'Availability changes, reschedules, and booking page updates.' },
      { title: 'Page and form edits', body: 'New dates, prices, photos, and text on existing pages.' },
      { title: 'Weekly report', body: 'New leads, replies waiting, failed steps, and anything unusual.' },
    ],
    process: [
      { title: 'List tasks', body: 'You write down what you do in GoHighLevel each week.' },
      { title: 'Write the steps', body: 'We turn each task into a short, repeatable checklist.' },
      { title: 'Trial', body: 'Start with a few tasks and review the results together.' },
      { title: 'Routine', body: 'Agree the hours, the reporting day, and what needs your approval.' },
    ],
    body: `## Tasks to hand over first

Pick work that is frequent, easy to check, and low risk if it goes wrong once.

| Hand over now | Hand over later | Keep |
| Scheduling approved content | Replying to routine enquiries | Pricing and offers |
| Cleaning contact records | Editing live workflows | Billing and owner access |
| Updating pipeline stages | Building new funnels | Hiring and client strategy |
| Weekly reports | Audience selection for campaigns | Final approval of mass messages |

## Virtual assistant or automation?

Before you pay someone to do a task every day, check whether GoHighLevel can do it for you. Moving a deal when a form is signed should be a workflow. Reading a messy email and deciding what it means is still a person’s job. I look for the first kind during setup, so you aren’t paying for hours that software should cover.

## How to give a virtual assistant safe access

- Create a separate user. Don’t share your login.
- Give sub-account access only, with the permissions the tasks need.
- Keep billing, phone settings, and user management for yourself.
- Ask for approval before any message goes to more than a few people.
- Remove access on the day the work ends.

Want to become a GoHighLevel assistant yourself? I teach the platform in my [live training](/training).`,
    related: [
      { label: 'GoHighLevel support', href: '/services/gohighlevel-support' },
      { label: 'GoHighLevel automation', href: '/services/gohighlevel-automation' },
      { label: 'GoHighLevel training', href: '/training' },
    ],
    faqs: [
      { q: 'What is the difference between a GoHighLevel VA and a GoHighLevel expert?', a: 'A virtual assistant runs the routine tasks in an account that already works. An expert designs, builds, and repairs the account. Many businesses use an expert first and an assistant afterwards.' },
      { q: 'How many hours do I need?', a: 'Start with the task list. Once each task is timed for a week or two, the right number of hours is usually clear.' },
      { q: 'Can a virtual assistant reply to my leads?', a: 'Yes, for routine questions with approved answers. Agree which messages need you, such as pricing exceptions and complaints.' },
      { q: 'Can agencies use this for client accounts?', a: 'Yes. Agencies can send routine tasks for several sub-accounts. For larger builds, see the white-label GoHighLevel service.' },
    ],
  },
  {
    slug: 'gohighlevel-ai',
    name: 'GoHighLevel AI Setup',
    title: 'GoHighLevel AI: Voice AI and Conversation AI Setup',
    description: 'GoHighLevel AI setup: Conversation AI, Voice AI, Reviews AI, and AI workflow actions trained on your business, with clear costs, human handoff, and testing before it talks to customers.',
    eyebrow: 'GoHighLevel AI',
    h1: 'GoHighLevel AI Setup: Agents That Know When to Hand Over',
    heroText: 'I set up GoHighLevel’s AI tools for chat, calls, reviews, and workflows, train them on your real answers, and test them hard before a customer does.',
    cta: 'Set Up GoHighLevel AI',
    whatHeading: 'What AI features does GoHighLevel have?',
    what: [
      'GoHighLevel AI covers several tools: Conversation AI replies to chats and messages, Voice AI answers and makes calls, Reviews AI drafts review replies, Content AI helps write copy, and AI workflow actions can decide, summarise, or translate inside an automation.',
      'HighLevel sells these together as “AI Employee” plans or by usage. The name suggests it works like a hire. In practice it needs the same things: clear instructions, correct information, limits on what it may promise, and someone checking its work.',
    ],
    forYou: [
      'Messages arrive in the evening and wait until morning',
      'You answer the same ten questions every day',
      'You turned AI on and it gave a customer a wrong answer',
      'You want to know the real cost before you switch it on',
    ],
    includedHeading: 'What GoHighLevel AI setup includes',
    includedIntro: 'We start with one agent doing one job well.',
    included: [
      { title: 'Knowledge base', body: 'Your services, prices, hours, policies, and real customer questions, cleaned up for the agent.' },
      { title: 'Conversation AI', body: 'Chat, SMS, and social replies that qualify leads and offer a booking.' },
      { title: 'Voice AI', body: 'An agent for missed or after-hours calls that takes details and books appointments.' },
      { title: 'Guardrails', body: 'Topics it must not answer, promises it can’t make, and words that bring in a person.' },
      { title: 'AI in workflows', body: 'Intent detection, summaries, and routing inside your existing automations.' },
      { title: 'Testing and review', body: 'A list of difficult test questions, then a regular look at real conversations.' },
    ],
    process: [
      { title: 'Choose one job', body: 'For example, reply to web chats outside office hours.' },
      { title: 'Train', body: 'I collect the right answers and write the instructions.' },
      { title: 'Suggest first', body: 'The AI drafts replies and your team approves them.' },
      { title: 'Let go slowly', body: 'Switch to automatic for the topics it handles well.' },
    ],
    body: `## GoHighLevel AI pricing

These are HighLevel’s published prices, checked on 11 December 2026. They change, so confirm them in your account before you budget.

| Option | Price | What it covers |
| AI Employee Growth | $50 a month per sub-account | Includes 100 Voice AI minutes and 1,000 Conversation AI responses |
| AI Employee Unlimited | $97 a month per sub-account | Voice, Conversation, and Reviews AI under a fair use policy |
| Voice AI, pay per use | $0.045 a minute plus voice, AI model, and phone costs | Billed by the minute |
| Reviews AI, pay per use | $0.01 per AI-assisted reply sent | Review replies |
| AI workflow actions | $0.01 per run | Decisions, summaries, translation |

([HighLevel AI pricing](https://help.gohighlevel.com/support/solutions/articles/155000006652))

Phone charges still apply to AI calls, even on an AI Employee plan. If your call volume is low, pay per use may be cheaper. If it is steady, compare a month of real usage with the fixed price.

## Suggestive or autopilot?

Conversation AI has three response modes: off, suggestive, and autopilot. In suggestive mode it drafts a reply and a person edits and sends it. In autopilot it replies on its own. I start every new agent in suggestive mode, because reading a week of drafts shows you exactly where your information is thin.

## Native Voice AI, Vapi, or Retell?

| Choose | When |
| GoHighLevel Voice AI | Calls are simple and everything already lives in GoHighLevel |
| [Vapi](/services/vapi-integration) | You need control over models, code, and custom tools |
| [Retell AI](/services/retell-ai-setup) | You want a dedicated voice platform with strong testing and call handling |`,
    related: [
      { label: 'AI voice agents', href: '/services/ai-voice-agents' },
      { label: 'AI chatbots', href: '/services/ai-chatbots' },
      { label: 'GoHighLevel automation', href: '/services/gohighlevel-automation' },
    ],
    faqs: [
      { q: 'What is GoHighLevel AI Employee?', a: 'AI Employee is HighLevel’s name for its bundle of AI tools, including Voice AI, Conversation AI, and Reviews AI. It is sold per sub-account as a monthly plan, or you can pay by usage.' },
      { q: 'Can GoHighLevel AI answer phone calls?', a: 'Yes. Voice AI can answer inbound calls, make outbound calls, collect details, and book appointments. HighLevel says it works with LC Phone or Twilio numbers.' },
      { q: 'Can the AI hand a conversation to a person?', a: 'Yes, and it should. I set clear handoff rules for complaints, pricing exceptions, and anything the agent isn’t sure about, and make sure a named person gets the alert.' },
      { q: 'Will it give wrong answers?', a: 'It can. The risk drops with a good knowledge base, narrow instructions, and testing, but it never reaches zero, which is why I keep a person reviewing conversations.' },
    ],
  },
]
