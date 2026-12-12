import type { ServicePageData } from '../service-pages'

// CRM, integration, and funnel pages. Platform facts checked on 11 December 2026 on zapier.com/pricing,
// help.make.com/credits, n8n.io/pricing, and docs.n8n.io/hosting.
// Keep every claim true: no invented results, clients, or prices.

export const crmPages: ServicePageData[] = [
  {
    slug: 'crm-setup',
    name: 'CRM Setup Services',
    title: 'CRM Setup Services: Pipelines, Fields, and Training',
    description: 'CRM setup services for small businesses on GoHighLevel, HubSpot, Pipedrive, or Zoho: sales pipeline design, custom fields, data import, core automations, and team training.',
    eyebrow: 'CRM Setup',
    h1: 'CRM Setup Services That Fit How Your Team Sells',
    heroText: 'I set up your CRM around your real sales process, import your contacts cleanly, and train your team, so the CRM gets used instead of avoided.',
    cta: 'Set Up My CRM',
    whatHeading: 'What does CRM setup involve?',
    what: [
      'CRM setup is configuring customer relationship management software for your business: the sales pipeline and its stages, the fields you track, how leads enter, who owns them, which tasks and reminders run, and what reports you see. It also includes importing your existing contacts and training the people who will use it.',
      'Most CRMs fail for one reason: the team doesn’t use them. That usually happens because the setup asks for too much typing and gives back too little. I aim for the opposite: few required fields, automatic updates wherever possible, and views that make each person’s day easier.',
    ],
    forYou: [
      'Your leads live in spreadsheets, inboxes, and memory',
      'You bought a CRM and your team still works around it',
      'You can’t answer “how many deals are open right now?”',
      'You are choosing a CRM and want it set up properly from day one',
    ],
    includedHeading: 'What CRM setup includes',
    includedIntro: 'The same steps on any CRM. The platform changes the details.',
    included: [
      { title: 'Pipeline design', body: 'Stages that match your sales process, each with a clear exit rule.' },
      { title: 'Fields and properties', body: 'Only the information you will use for decisions, follow-up, or reports.' },
      { title: 'Lead capture', body: 'Website forms, calls, and ads feeding the CRM with the source attached.' },
      { title: 'Data import', body: 'Contacts and deals cleaned, mapped, and imported without duplicates.' },
      { title: 'Core automations', body: 'Lead assignment, follow-up tasks, reminders, and stage updates.' },
      { title: 'Training', body: 'Short, recorded sessions for each role, using your real data.' },
    ],
    process: [
      { title: 'Map the sale', body: 'From first contact to paid invoice, including who does what.' },
      { title: 'Configure', body: 'Pipeline, fields, users, and permissions.' },
      { title: 'Import and connect', body: 'Data in, forms and email connected, automations on.' },
      { title: 'Train and adjust', body: 'Two weeks of real use, then changes based on what the team found.' },
    ],
    body: `## Which CRM should you choose?

| CRM | Good fit | Consider |
| [GoHighLevel](/services/gohighlevel-setup) | Service businesses and agencies wanting CRM, booking, SMS, and funnels together | More set-up work, and usage costs for messaging |
| HubSpot | B2B teams wanting a polished CRM with room to grow | Costs rise quickly with paid hubs and seats |
| Pipedrive | Sales-led teams that live in a pipeline | Marketing features are lighter |
| Zoho CRM | Budget-conscious teams already using Zoho apps | Can feel complex to configure |

I don’t earn commission from any of them, so the recommendation follows your needs.

## Pipeline stages: how many?

Most small businesses need five to seven. A stage should describe something that happened, not a feeling. “Proposal sent” is a stage. “Warm” isn’t. A useful test: could two people look at the same deal and agree which stage it belongs in? If not, the definition needs work.

A simple service pipeline might be: New enquiry, Contacted, Call booked, Proposal sent, Won, Lost (with a reason).

## The fields worth having on day one

- Lead source, so you know which marketing works
- Owner, so every lead has a person
- Service or product of interest
- Deal value and expected close date
- Lost reason, so you learn from the deals you don’t win

Everything else can wait until someone needs it for a real decision. Moving from another system? See [CRM migration](/services/crm-migration).`,
    related: [
      { label: 'CRM automation', href: '/services/crm-automation' },
      { label: 'CRM migration', href: '/services/crm-migration' },
      { label: 'GoHighLevel setup', href: '/services/gohighlevel-setup' },
    ],
    faqs: [
      { q: 'How much does CRM setup cost?', a: 'It depends on the platform, the number of pipelines, how much data there is to clean, and the integrations needed. You get a fixed quote after a short discovery call. The CRM subscription is paid to the vendor.' },
      { q: 'Which CRM is best for a small business?', a: 'It depends on how you sell. Service businesses that book appointments often suit GoHighLevel. B2B sales teams often prefer HubSpot or Pipedrive.' },
      { q: 'Can you import my spreadsheet into a CRM?', a: 'Yes. I clean the data first, removing duplicates and fixing phone and email formats, then map each column to the right field.' },
      { q: 'Will my team actually use the CRM?', a: 'They are far more likely to when it saves them time. I keep required fields to a minimum, automate updates, and train each role on the views they need.' },
    ],
  },
  {
    slug: 'crm-automation',
    name: 'CRM Automation Services',
    title: 'CRM Automation: Lead Routing, Tasks, and Reports',
    description: 'CRM automation services: automatic lead routing, follow-up tasks, pipeline updates, data enrichment, and reports in GoHighLevel, HubSpot, Pipedrive, or Zoho, so nothing depends on memory.',
    eyebrow: 'CRM Automation',
    h1: 'CRM Automation So Your Pipeline Updates Itself',
    heroText: 'I automate the manual steps in your CRM: assigning leads, creating tasks, moving deals, keeping data clean, and sending reports, so your team sells instead of typing.',
    cta: 'Automate My CRM',
    whatHeading: 'What is CRM automation?',
    what: [
      'CRM automation uses rules inside your CRM, or connected tools, to do routine work without a person. When a lead arrives, it can be assigned. When a deal moves, a task can be created. When a proposal is signed, the next team can be told.',
      'Start by listing every manual step your team takes in the CRM each week. Anything that follows the same rule every time is a candidate. Anything that needs judgement stays with a person, but the CRM can still remind them.',
    ],
    forYou: [
      'Leads sit unassigned until someone notices',
      'Reps forget follow-up tasks',
      'Your pipeline is out of date by Friday',
      'Building a weekly report takes hours',
    ],
    includedHeading: 'CRM automations I build',
    includedIntro: 'Small, reliable rules that add up.',
    included: [
      { title: 'Lead routing', body: 'Round robin, territory, or service-based assignment, with a backup owner.' },
      { title: 'Task creation', body: 'Follow-up tasks on new leads, quiet deals, and upcoming renewals.' },
      { title: 'Stage updates', body: 'Deals move when something real happens, such as a booking or a signature.' },
      { title: 'Data hygiene', body: 'Duplicate checks, formatting, and alerts for missing key fields.' },
      { title: 'Handoffs', body: 'Won deals trigger onboarding, invoicing, or project creation.' },
      { title: 'Automated reports', body: 'A weekly summary of new leads, pipeline value, and stuck deals.' },
    ],
    process: [
      { title: 'List manual steps', body: 'Every repeat action in the CRM, with how often it happens.' },
      { title: 'Agree the rules', body: 'Written in plain words before any building.' },
      { title: 'Build and test', body: 'Using test records, then a watched period with real ones.' },
      { title: 'Document', body: 'A list of every rule, its trigger, and its owner.' },
    ],
    body: `## Five CRM automations most businesses need

1. **Assign every new lead** within minutes, with a backup if the owner is away.
2. **Create a follow-up task** if a lead hasn’t been contacted by a set time.
3. **Flag stuck deals** that haven’t moved for longer than normal for that stage.
4. **Ask for a lost reason** whenever a deal is closed as lost.
5. **Send a weekly summary** to the owner every Monday.

## Built-in automation or an outside tool?

| Use the CRM’s own automation when | Use n8n, Make, or Zapier when |
| The trigger and action are both in the CRM | Data comes from or goes to other apps |
| The logic is simple | You need to transform or combine data |
| You want fewer moving parts | The CRM lacks the trigger or action you need |

Plan limits matter here. Some CRMs only include workflow automation on higher tiers, so check before you design.

## Automation needs clean data

A routing rule based on “state” fails if half your contacts have it blank and the rest spell it three ways. Before automating, I fix the fields the rules depend on, and add checks so new records arrive clean. This is less exciting than AI, but it decides whether the automation works.

For the messages your CRM sends, see [marketing automation](/services/marketing-automation). For connecting the CRM to other tools, see [API integration](/services/api-integration).`,
    related: [
      { label: 'CRM setup', href: '/services/crm-setup' },
      { label: 'Workflow automation', href: '/services/workflow-automation' },
      { label: 'GoHighLevel automation', href: '/services/gohighlevel-automation' },
    ],
    faqs: [
      { q: 'What can be automated in a CRM?', a: 'Lead assignment, follow-up tasks, stage changes, reminders, data clean-up, handoffs to other teams, and reports. Judgement calls such as pricing should stay with people.' },
      { q: 'Does my CRM support automation?', a: 'Most do, but often only on certain plans. I check your plan’s limits before designing anything.' },
      { q: 'Can CRM automation use AI?', a: 'Yes. AI can summarise calls, sort replies, or suggest the next step. I keep a person approving anything that goes to customers.' },
      { q: 'How do I know my automations are working?', a: 'Each one should have an owner, a failure alert, and a simple report showing how often it ran. I set those up as part of the build.' },
    ],
  },
  {
    slug: 'crm-migration',
    name: 'CRM Migration Services',
    title: 'CRM Migration Services: Move Data Without Loss',
    description: 'CRM migration services between HubSpot, Salesforce, Pipedrive, Zoho, GoHighLevel, and spreadsheets: data audit, field mapping, clean-up, test import, record counts, and a safe cutover.',
    eyebrow: 'CRM Migration',
    h1: 'CRM Migration With a Field Map, Test Import, and Record Counts',
    heroText: 'I move your contacts, companies, deals, and history from one CRM to another, check the totals against the old system, and switch over without leaving leads in limbo.',
    cta: 'Plan My CRM Migration',
    whatHeading: 'What is CRM migration?',
    what: [
      'CRM migration is moving your customer data and processes from one system to another. The data includes contacts, companies, deals, notes, and activity history. The processes include pipelines, automations, forms, and reports, which usually have to be rebuilt in the new system.',
      'The risk isn’t losing everything. It is losing pieces quietly: the notes that didn’t map, the deals linked to the wrong company, the opt-outs that didn’t carry across. A good migration is mostly checking.',
    ],
    forYou: [
      'You are switching CRMs and worried about losing history',
      'Your data is spread across several tools',
      'A previous migration left duplicates and broken links',
      'You need the switch to happen with minimal downtime',
    ],
    includedHeading: 'CRM migration checklist',
    includedIntro: 'Every step leaves something you can verify.',
    included: [
      { title: 'Data audit', body: 'Record types, counts, custom fields, and how records link to each other.' },
      { title: 'Field mapping', body: 'Each old field matched, merged, or deliberately retired.' },
      { title: 'Clean-up', body: 'Duplicates, invalid emails, phone formats, and empty fields fixed before moving.' },
      { title: 'Test migration', body: 'A sample moved and checked by someone who knows the customers.' },
      { title: 'Full migration', body: 'All records moved, with counts compared for every record type.' },
      { title: 'Process rebuild', body: 'Pipelines, automations, and reports rebuilt in the new CRM.' },
    ],
    process: [
      { title: 'Back up', body: 'A full export of the old system, stored safely and owned by you.' },
      { title: 'Map and clean', body: 'We agree what moves and how.' },
      { title: 'Test, then move', body: 'Sample first, full migration second, counts checked each time.' },
      { title: 'Switch and verify', body: 'Forms and integrations moved, old system kept read-only for a while.' },
    ],
    body: `## What moves easily, and what doesn’t

| Usually moves well | Needs planning | Usually rebuilt |
| Contacts and companies | Notes, emails, and call history | Automations and workflows |
| Deals and stages | Links between records | Forms and landing pages |
| Tags and simple fields | Attachments and files | Reports and dashboards |
| Owners and dates | Consent and opt-out records | Email templates |

## Count every record

The simplest quality check is also the most important. Before and after the migration, count each record type in both systems: contacts, companies, deals by stage, and opt-outs. The numbers should match, or differ only by the duplicates you chose to merge. Any other gap gets investigated before switching off the old system.

## Common CRM migrations

- HubSpot to GoHighLevel, often to bring booking and SMS into the same tool. See [GoHighLevel migration](/services/gohighlevel-migration).
- Spreadsheets to a first CRM, which is mainly a clean-up job.
- Pipedrive or Zoho to HubSpot, often when marketing needs grow.
- Salesforce to a simpler CRM, when a small team is paying for complexity it doesn’t use.
- A homegrown database to a standard CRM, which usually needs a custom export.

## Timing the switch

Pick a quiet period, freeze changes in the old CRM for the last export, and move integrations in a set order: forms first, then email, then phone and other tools. Keep the old system available read-only until your team is confident nothing is missing.`,
    related: [
      { label: 'GoHighLevel migration', href: '/services/gohighlevel-migration' },
      { label: 'CRM setup', href: '/services/crm-setup' },
      { label: 'API integration', href: '/services/api-integration' },
    ],
    faqs: [
      { q: 'How long does a CRM migration take?', a: 'It depends on the amount of data, how clean it is, and how many automations and integrations need rebuilding. You get a timeline after the data audit.' },
      { q: 'Will I lose data during a CRM migration?', a: 'You shouldn’t, if there is a full backup, a test migration, and record counts compared at the end. Some history may be kept in the archive instead of moved, by agreement.' },
      { q: 'Can automations be migrated between CRMs?', a: 'Not directly. Each CRM builds automations differently, so they are rebuilt. It is a good chance to remove the ones nobody uses.' },
      { q: 'Do you use a migration tool?', a: 'Sometimes. Tools help with large or complex data. For smaller migrations, carefully prepared CSV imports are often simpler and easier to check.' },
    ],
  },
  {
    slug: 'make-automation',
    name: 'Make.com Automation',
    title: 'Make.com Automation Expert: Scenarios Built Right',
    description: 'Make.com automation expert for multi-step scenarios: routers, iterators, aggregators, HTTP requests, error handlers, and credit-efficient design, connected to your CRM and apps.',
    eyebrow: 'Make.com Automation',
    h1: 'Make.com Automation for Scenarios That Need Real Logic',
    heroText: 'I design and build Make.com scenarios with clean structure, error handlers, and sensible credit use, so complex automations keep running when data gets messy.',
    cta: 'Build My Make Scenario',
    whatHeading: 'What is Make.com used for?',
    what: [
      'Make, formerly Integromat, is a visual automation platform. You build scenarios on a canvas: a trigger, then modules that act in other apps, with routers to branch, iterators and aggregators to handle lists, and filters to decide what continues.',
      'It shines when a workflow has several branches or needs data reshaped between apps. That power also makes scenarios easy to tangle. Most of my Make work is either building new scenarios cleanly or rescuing ones that grew without a plan.',
    ],
    forYou: [
      'Your automation has branches, loops, or several apps',
      'Your scenarios fail silently or use too many credits',
      'Zapier has become expensive or limiting',
      'You need to call an API that has no ready-made module',
    ],
    includedHeading: 'What Make.com automation work includes',
    includedIntro: 'Clean scenarios you can read six months later.',
    included: [
      { title: 'Scenario architecture', body: 'Split into sensible scenarios instead of one giant canvas.' },
      { title: 'Routers and filters', body: 'Clear branch rules, named so anyone can follow them.' },
      { title: 'Iterators and aggregators', body: 'Lists of items processed correctly, then combined.' },
      { title: 'HTTP and webhooks', body: 'Connections to any API, with authentication handled safely.' },
      { title: 'Error handlers', body: 'Retries, fallbacks, and alerts so failures are seen.' },
      { title: 'Credit efficiency', body: 'Fewer unnecessary operations, filters early, and smart scheduling.' },
    ],
    process: [
      { title: 'Map', body: 'The data, the apps, and the branches on paper first.' },
      { title: 'Build', body: 'Small, tested pieces joined together.' },
      { title: 'Break it', body: 'Missing fields, empty lists, and app errors on purpose.' },
      { title: 'Document', body: 'Notes on each scenario and a run book for failures.' },
    ],
    body: `## How Make.com pricing works

Make bills in credits. According to Make’s help centre, credits replaced “operations” as the billing unit without changing plan prices, and for most apps one operation still uses one credit. Built-in AI features can use more, based on tokens. ([Make help: credits](https://help.make.com/credits))

So the cost of a scenario depends on how many modules run, how often, and on how many items. A scenario that checks for new data every minute and finds nothing still uses credits. Webhooks, early filters, and fewer polling triggers keep costs down.

## Make.com building blocks in plain words

- **Router:** sends the data down different paths, like “if new customer, do this; if existing, do that”.
- **Iterator:** takes a list, such as order lines, and handles each item separately.
- **Aggregator:** collects those items back into one bundle, such as a single summary.
- **Filter:** lets data continue only if it meets a condition.
- **Error handler:** decides what happens when a module fails: retry, skip, or alert.

## Make, Zapier, or n8n?

Make is a strong middle ground: more visual power than [Zapier](/services/zapier-automation), and less technical than self-hosting [n8n](/services/n8n-automation). If your workflows are mostly simple two-step links, Zapier may be easier. If you need code, high volume, or full control over where data lives, n8n may suit better. I compare them on the [workflow automation](/services/workflow-automation) page.`,
    related: [
      { label: 'Workflow automation', href: '/services/workflow-automation' },
      { label: 'n8n automation', href: '/services/n8n-automation' },
      { label: 'API integration', href: '/services/api-integration' },
    ],
    faqs: [
      { q: 'What is Make.com?', a: 'Make, formerly Integromat, is a visual automation platform where you connect apps in scenarios with branches, loops, and data transformation.' },
      { q: 'How do Make.com credits work?', a: 'Credits are Make’s billing unit. For most apps one operation uses one credit, and some AI features use more based on tokens. Your plan sets how many credits you get.' },
      { q: 'Can you fix my existing Make scenarios?', a: 'Yes. I review them, add error handling, remove wasted operations, and split or rebuild the ones that are hard to maintain.' },
      { q: 'Is Make better than Zapier?', a: 'For complex, multi-branch workflows, Make is often more flexible and can cost less. For simple links between popular apps, Zapier is quicker to set up.' },
    ],
  },
  {
    slug: 'zapier-automation',
    name: 'Zapier Automation',
    title: 'Zapier Automation Expert: Zaps That Keep Working',
    description: 'Zapier automation expert: multi-step Zaps, paths, filters, formatter steps, webhooks, and AI steps, built with error alerts and task efficiency to connect your apps reliably.',
    eyebrow: 'Zapier Automation',
    h1: 'Zapier Automation That Connects Your Apps and Stays Connected',
    heroText: 'I build and repair Zapier workflows: multi-step Zaps with clean filters, formatting, and paths, plus alerts when something stops, so your apps share data without babysitting.',
    cta: 'Build My Zaps',
    whatHeading: 'What is Zapier automation?',
    what: [
      'Zapier connects thousands of web apps so that an event in one starts actions in others. Each automation is called a Zap. A trigger, such as a new form entry, starts it, and actions follow: create a contact, post a message, add a row, send an email.',
      'Zapier is the easiest automation platform to start with, which is why many businesses end up with dozens of Zaps built by different people. The work I do most is making those reliable, efficient, and understandable.',
    ],
    forYou: [
      'You want two or three apps to share data without coding',
      'Your Zaps break and you find out from customers',
      'Your task usage keeps climbing',
      'Nobody knows what half your Zaps do',
    ],
    includedHeading: 'What Zapier automation work includes',
    includedIntro: 'New Zaps or a clean-up of the ones you have.',
    included: [
      { title: 'Zap design', body: 'The trigger, actions, and data mapping planned before building.' },
      { title: 'Filters and paths', body: 'Only the right records continue, and each case gets its own branch.' },
      { title: 'Formatter steps', body: 'Names, dates, phone numbers, and text cleaned between apps.' },
      { title: 'Webhooks', body: 'Connections to apps without a Zapier integration.' },
      { title: 'Error alerts', body: 'Notifications when a Zap fails, sent to the person responsible.' },
      { title: 'Zap inventory', body: 'A list of every Zap, what it does, and who owns it.' },
    ],
    process: [
      { title: 'Review', body: 'Your current Zaps, task history, and error log.' },
      { title: 'Plan', body: 'What to keep, merge, rebuild, or switch off.' },
      { title: 'Build', body: 'Clear names, folders, and tested steps.' },
      { title: 'Monitor', body: 'Alerts set up and a monthly check of failures and tasks.' },
    ],
    body: `## How Zapier pricing works

Zapier bills in tasks, counted each time an action step runs successfully. Published plans on 11 December 2026 ([Zapier pricing](https://zapier.com/pricing)):

| Plan | Starting price | Includes |
| Free | $0 | 100 tasks a month, two-step Zaps |
| Professional | $19.99 a month | 750 tasks, multi-step Zaps, webhooks |
| Team | $69 a month | 2,000 tasks, 25 users, shared Zaps |
| Enterprise | Custom | Unlimited users and admin controls |

Prices are lower when you pay yearly, and rise as you choose more tasks.

## Ways to use fewer Zapier tasks

- Put filters as early as possible, so unwanted records stop before using actions
- Combine several small Zaps doing similar work into one with paths
- Avoid Zaps that update a record and then trigger themselves again
- Move high-volume or complex workflows to [Make](/services/make-automation) or [n8n](/services/n8n-automation) if the bill no longer makes sense

## Common reasons Zaps fail

1. An app connection expired after a password change
2. A field was renamed or deleted in one of the apps
3. A required field arrived empty
4. The data format changed, such as a date or phone number
5. The app hit a rate limit during a busy period

Each of these is preventable or at least visible. I add formatter steps for messy data, defaults for empty fields, and alerts for failures, then write down which connections need re-authorising when staff change.`,
    related: [
      { label: 'Workflow automation', href: '/services/workflow-automation' },
      { label: 'Make automation', href: '/services/make-automation' },
      { label: 'GoHighLevel integration', href: '/services/gohighlevel-integration' },
    ],
    faqs: [
      { q: 'What is a Zap?', a: 'A Zap is an automated workflow in Zapier. It has one trigger, such as a new form entry, and one or more actions in other apps.' },
      { q: 'How much does Zapier cost?', a: 'Zapier has a free plan with 100 tasks a month. Paid plans started at $19.99 a month for 750 tasks on 11 December 2026, with lower prices on yearly billing.' },
      { q: 'Can you fix my broken Zaps?', a: 'Yes. I check the error history, fix the cause, and add alerts and safeguards so the same failure doesn’t go unnoticed again.' },
      { q: 'When should I move away from Zapier?', a: 'Consider it when task costs climb with volume, or when workflows need complex logic or code. Make or n8n can be better fits for those.' },
    ],
  },
  {
    slug: 'n8n-automation',
    name: 'n8n Automation',
    title: 'n8n Automation Expert: Cloud and Self-Hosted Workflows',
    description: 'n8n automation expert: AI agent workflows, code nodes, HTTP requests, webhooks, and self-hosted or n8n Cloud setups with error workflows, credentials management, and monitoring.',
    eyebrow: 'n8n Automation',
    h1: 'n8n Automation for AI Workflows, Code, and Data You Control',
    heroText: 'I build n8n workflows that connect your apps, call AI models, and run custom code, on n8n Cloud or your own server, with error handling and monitoring included.',
    cta: 'Build My n8n Workflow',
    whatHeading: 'What is n8n?',
    what: [
      'n8n is a workflow automation platform that connects apps and services with nodes on a visual canvas. It stands out in three ways: you can add JavaScript or Python code inside workflows, it has strong AI agent features, and you can host it yourself.',
      'Self-hosting means your data stays on servers you control, which matters to some businesses. It also means someone has to look after updates, backups, and security. I help you decide whether that trade is worth it.',
    ],
    forYou: [
      'You need AI steps inside your automations',
      'Your workflows need custom code or complex data handling',
      'You run a high volume of automations and want predictable costs',
      'You need to keep data on your own infrastructure',
    ],
    includedHeading: 'What n8n automation work includes',
    includedIntro: 'From hosting choice to monitored workflows.',
    included: [
      { title: 'Hosting setup', body: 'n8n Cloud, or self-hosted with Docker, backups, and updates planned.' },
      { title: 'Workflow builds', body: 'Triggers, app nodes, branches, and loops, named clearly.' },
      { title: 'AI agent workflows', body: 'AI models with tools, memory, and human approval steps.' },
      { title: 'Code nodes', body: 'JavaScript or Python where a standard node can’t do the job.' },
      { title: 'HTTP and webhooks', body: 'Connections to any API, with credentials stored safely.' },
      { title: 'Error workflows', body: 'A central workflow that catches failures and alerts the right person.' },
    ],
    process: [
      { title: 'Decide hosting', body: 'Cloud or self-hosted, based on data, volume, and who maintains it.' },
      { title: 'Build', body: 'Workflows in small, testable parts.' },
      { title: 'Test', body: 'Edge cases, failures, and AI outputs checked.' },
      { title: 'Run', body: 'Monitoring, logs, and a simple guide for your team.' },
    ],
    body: `## n8n Cloud or self-hosted?

| | n8n Cloud | Self-hosted |
| Setup | Sign up and start | Server, Docker, domain, and security |
| Maintenance | Handled by n8n | Your job: updates, backups, uptime |
| Cost | Monthly plan by executions | Server costs; Community edition is free |
| Data location | n8n’s infrastructure | Your own servers |
| Best for | Most small businesses | Strict data needs or high volume with technical support |

n8n’s published cloud plans on 11 December 2026 started at €20 a month billed yearly for 2,500 workflow executions, and €50 for 10,000. n8n counts one execution per full workflow run, however many steps it has. ([n8n pricing](https://n8n.io/pricing/))

## n8n for AI automation

n8n includes AI agent nodes that let a language model call tools, such as searching a database, updating a CRM, or sending a message. That is powerful and needs limits. I give agents only the tools they need, require human approval for actions that reach customers or delete data, and log every decision so you can see what happened.

## Example n8n workflows

- New lead: enrich the company, score it with AI, and route it to the right owner
- Content: research a topic, draft an outline, and send it for review
- Support: classify incoming email and draft a reply for approval
- Reporting: pull numbers from several tools into one weekly summary
- Voice: receive a [Vapi](/services/vapi-integration) call result and update GoHighLevel

Not sure n8n is the right tool? Compare it with [Make](/services/make-automation) and [Zapier](/services/zapier-automation).`,
    related: [
      { label: 'Workflow automation', href: '/services/workflow-automation' },
      { label: 'AI automation services', href: '/services/ai-automation' },
      { label: 'API integration', href: '/services/api-integration' },
    ],
    faqs: [
      { q: 'Is n8n free?', a: 'The self-hosted Community edition is free to use, but you pay for the server and maintain it yourself. n8n Cloud and the Business and Enterprise editions are paid.' },
      { q: 'What is the difference between n8n and Zapier?', a: 'Zapier is simpler and fully hosted, and bills by task. n8n supports code, advanced AI workflows, and self-hosting, and bills cloud plans by workflow execution.' },
      { q: 'Can n8n connect to GoHighLevel?', a: 'Yes, through GoHighLevel’s API and webhooks. n8n can create contacts, update opportunities, and react to events from your account.' },
      { q: 'Do you maintain self-hosted n8n?', a: 'I can set it up with backups and an update plan. If nobody on your side can maintain a server, n8n Cloud is usually the safer choice.' },
    ],
  },
  {
    slug: 'api-integration',
    name: 'API Integration Services',
    title: 'Custom API Integration Services for Your Business Tools',
    description: 'Custom API integration services: connect your CRM, booking system, accounting, ecommerce, and industry software with webhooks and APIs, including two-way sync, error handling, and monitoring.',
    eyebrow: 'API Integration',
    h1: 'Custom API Integration When the Ready-Made Connector Isn’t Enough',
    heroText: 'I connect business systems through their APIs: two-way sync, webhooks, and custom logic, with clear rules for conflicts and alerts when something fails.',
    cta: 'Discuss My Integration',
    whatHeading: 'What is API integration?',
    what: [
      'An API, or application programming interface, is how one piece of software talks to another. API integration uses it to move data or trigger actions between your systems automatically, for example sending a new booking from your industry software into your CRM.',
      'Custom API work makes sense when there is no native integration, when the existing connector misses fields you need, or when volume and reliability matter more than a quick setup.',
    ],
    forYou: [
      'Your industry software has no Zapier app or CRM connector',
      'An existing connector misses data you need',
      'You need two systems to stay in sync in both directions',
      'Sync failures are causing double entry or missed jobs',
    ],
    includedHeading: 'What API integration services include',
    includedIntro: 'From checking what the API can really do to monitoring the live connection.',
    included: [
      { title: 'API assessment', body: 'What the API offers, its limits, its authentication, and its documentation.' },
      { title: 'Data mapping', body: 'Fields, formats, and IDs matched between the systems.' },
      { title: 'Sync rules', body: 'Direction, timing, and which system wins a conflict.' },
      { title: 'Build', body: 'Through n8n, Make, or custom code, whichever is simplest to maintain.' },
      { title: 'Error handling', body: 'Retries, rate limits, logging, and alerts.' },
      { title: 'Documentation', body: 'How it works, where credentials live, and how to pause it safely.' },
    ],
    process: [
      { title: 'Assess', body: 'I read the API documentation and test access before quoting.' },
      { title: 'Design', body: 'A one-page plan of data flow and conflict rules.' },
      { title: 'Build and test', body: 'With test data, then a watched live period.' },
      { title: 'Monitor', body: 'Alerts and logs so problems show up early.' },
    ],
    body: `## Questions I answer before quoting an API integration

- **Is there an API, and can you get access?** Some vendors charge extra or require a higher plan.
- **What are the rate limits?** They decide how fast and how often data can move.
- **Are there webhooks?** Events sent instantly are better than checking every few minutes.
- **What IDs link records?** Without a shared ID or reliable email, matching becomes guesswork.
- **Who owns each field?** Two-way sync needs a rule for every field that both systems can edit.

## Webhooks or polling?

| | Webhooks | Polling |
| How it works | The system sends an event the moment something happens | Your integration asks “anything new?” on a schedule |
| Speed | Near instant | Depends on the schedule |
| Cost | Efficient | Can waste requests when nothing changed |
| Risk | Missed events if the receiver is down | Delays and rate-limit pressure |

I prefer webhooks where they exist, with a periodic check to catch anything missed.

## Integration platform or custom code?

An integration platform such as [n8n](/services/n8n-automation) or [Make](/services/make-automation) is faster to build and easier for others to read. Custom code suits very high volume, unusual authentication, or logic that would be awkward on a canvas. I choose the option your team can maintain after I hand it over, not the most impressive one.

Connecting to GoHighLevel specifically? See [GoHighLevel integration](/services/gohighlevel-integration).`,
    related: [
      { label: 'GoHighLevel integration', href: '/services/gohighlevel-integration' },
      { label: 'n8n automation', href: '/services/n8n-automation' },
      { label: 'CRM migration', href: '/services/crm-migration' },
    ],
    faqs: [
      { q: 'What does an API integration cost?', a: 'It depends on the APIs involved, the number of data types, and whether sync is one-way or two-way. I check the API documentation first and then give a fixed quote.' },
      { q: 'Can you integrate software that has no API?', a: 'Sometimes, through scheduled exports, email parsing, or a database connection. These are less reliable, so I explain the trade-offs first.' },
      { q: 'Who maintains the integration after launch?', a: 'You can maintain it with the documentation I provide, or I can monitor and update it on a support plan. APIs change, so someone should own it.' },
      { q: 'Is my data safe?', a: 'I store credentials in the platform’s secure credential storage, give each connection the least access it needs, and avoid copying sensitive data anywhere it doesn’t need to be.' },
    ],
  },
  {
    slug: 'sales-funnel-builder',
    name: 'Sales Funnel Builder',
    title: 'Sales Funnel Builder: Strategy, Copy, and Setup',
    description: 'Done-for-you sales funnel builder: funnel strategy, landing page copy, lead magnet or booking offer, checkout, email and SMS follow-up, and tracking, in GoHighLevel, WordPress, or your platform.',
    eyebrow: 'Sales Funnel Builder',
    h1: 'Sales Funnels Built From the Offer Out, Not the Template In',
    heroText: 'I plan, write, and build your sales funnel: the offer, the pages, the checkout or booking, and the follow-up, with tracking that shows where people drop off.',
    cta: 'Build My Funnel',
    whatHeading: 'What is a sales funnel?',
    what: [
      'A sales funnel is the path a person takes from first seeing your business to buying. Online, it is usually a sequence of pages and messages: an ad or post, a landing page, a sign-up or booking, follow-up emails or texts, and finally a sale.',
      'A funnel builder, the software, makes the pages. A sales funnel builder, the person, decides what the pages say, in which order, and what happens when someone doesn’t buy. That second part is where most of the results come from.',
    ],
    forYou: [
      'You sell a clear product or service and want a dedicated path to buy',
      'You run ads to your homepage and get few sales',
      'Your current funnel gets visits but few sign-ups',
      'You have no follow-up for people who don’t buy straight away',
    ],
    includedHeading: 'What the sales funnel build includes',
    includedIntro: 'Strategy, copy, build, and follow-up in one project.',
    included: [
      { title: 'Funnel strategy', body: 'The audience, the offer, the traffic source, and the funnel type that fits.' },
      { title: 'Landing page copy', body: 'Headline, problem, offer, proof, objections, and call to action.' },
      { title: 'Page build', body: 'Fast, mobile-first pages in GoHighLevel, WordPress, or your platform.' },
      { title: 'Checkout or booking', body: 'Payment, order bumps where sensible, or a booking calendar.' },
      { title: 'Follow-up sequence', body: 'Email and SMS for people who start but don’t finish.' },
      { title: 'Tracking', body: 'Conversion events and sources, so each step can be measured.' },
    ],
    process: [
      { title: 'Plan', body: 'Who it is for, what they get, and why they should act now.' },
      { title: 'Write', body: 'Copy first, then design around it.' },
      { title: 'Build and connect', body: 'Pages, payment or booking, CRM, and follow-up.' },
      { title: 'Launch and improve', body: 'Small tests on the biggest drop-off point.' },
    ],
    body: `## Which funnel type do you need?

| Funnel type | Best for | Main goal |
| Lead magnet funnel | Building a list for later sales | Email sign-up |
| Booking funnel | Services sold on a call | Booked appointment |
| Tripwire funnel | Turning leads into buyers with a small first offer | First purchase |
| Webinar or class funnel | Higher-priced offers that need teaching | Registration and attendance |
| Product launch funnel | New offers with a launch date | Sales in a set window |
| Application funnel | Premium or limited services | Qualified applications |

## The parts of a landing page that do the work

1. **A headline that names the result** for a specific person
2. **The problem**, described in the reader’s words
3. **The offer**, with exactly what they get
4. **Proof**: real reviews, numbers, or examples, never invented
5. **Objections answered**: price, time, risk, and “will this work for me?”
6. **One clear call to action**, repeated

Design matters, but copy and offer matter more. A plain page with a strong offer usually beats a beautiful page with a vague one.

## Fix the biggest drop first

Once the funnel is live, look at each step’s conversion rate. If many people visit but few sign up, work on the headline and offer. If they sign up but don’t book, work on the follow-up. Change one thing at a time, so you know what helped.

Looking for lead generation rather than direct sales? See [lead generation funnels](/services/lead-generation-funnel). Need a full website instead? See [website design](/services/website-design).`,
    related: [
      { label: 'Lead generation funnel', href: '/services/lead-generation-funnel' },
      { label: 'Website design', href: '/services/website-design' },
      { label: 'Email and SMS marketing', href: '/services/email-sms-marketing' },
    ],
    faqs: [
      { q: 'What is the best sales funnel builder software?', a: 'It depends on what else you need. GoHighLevel combines funnels with CRM and messaging. ClickFunnels focuses on funnels. WordPress offers flexibility. I build on the platform that fits your business.' },
      { q: 'How much does it cost to build a sales funnel?', a: 'It depends on the number of pages, whether copy is included, and the integrations needed. You get a fixed quote after we agree the strategy.' },
      { q: 'Do you write the copy?', a: 'Yes. Copy is part of the service, because the words decide whether the funnel works. You approve everything before launch.' },
      { q: 'Can you improve my existing funnel?', a: 'Yes. I review the numbers at each step, find the biggest drop, and fix that first.' },
    ],
  },
  {
    slug: 'lead-generation-funnel',
    name: 'Lead Generation Funnel',
    title: 'Lead Generation Funnel Design and Setup',
    description: 'Lead generation funnel design: lead magnet or offer, landing page, form, instant follow-up, booking, and source tracking, built to bring qualified leads into your CRM.',
    eyebrow: 'Lead Generation Funnel',
    h1: 'Lead Generation Funnels That Bring Leads You Can Actually Call',
    heroText: 'I design lead generation funnels with a clear offer, a focused landing page, instant follow-up, and tracking, so new leads arrive qualified and land in your CRM with their source.',
    cta: 'Build My Lead Funnel',
    whatHeading: 'What is a lead generation funnel?',
    what: [
      'A lead generation funnel is the path that turns a stranger into a lead: they see an ad or post, land on a page with an offer, share their details, and receive an immediate follow-up. The offer might be a guide, a checklist, a quote, a free consultation, or a class.',
      'The aim isn’t the most leads. It is the most leads your team can turn into customers. A funnel that brings hundreds of people who never answer the phone is a cost, not a win.',
    ],
    forYou: [
      'You need a steady flow of enquiries for a service business',
      'Your ads bring clicks but few form fills',
      'Your leads are poor quality or hard to reach',
      'You don’t know which channel brings your best leads',
    ],
    includedHeading: 'What the lead generation funnel includes',
    includedIntro: 'Every part from the first click to the first conversation.',
    included: [
      { title: 'Offer', body: 'A lead magnet or consultation offer your ideal customer wants.' },
      { title: 'Landing page', body: 'One page, one goal, with proof and a short form.' },
      { title: 'Qualifying form', body: 'The fewest fields needed to judge fit and follow up.' },
      { title: 'Instant follow-up', body: 'Email and SMS within minutes, plus a booking link.' },
      { title: 'Source tracking', body: 'UTM tags and hidden fields, so every lead shows where it came from.' },
      { title: 'CRM connection', body: 'Leads created, tagged, and assigned automatically.' },
    ],
    process: [
      { title: 'Choose the offer', body: 'We test the idea with real customers before building.' },
      { title: 'Build the page', body: 'Copy, design, and form, mobile first.' },
      { title: 'Connect follow-up', body: 'Messages, booking, and CRM, tested end to end.' },
      { title: 'Measure', body: 'Cost per lead, booking rate, and quality by source.' },
    ],
    body: `## Lead generation funnel stages

| Stage | What happens | What to measure |
| Attract | Ads, social posts, search, or referrals | Clicks and cost |
| Convert | Landing page and form | Form completion rate |
| Respond | Instant email or SMS | Reply and open rate |
| Qualify | Questions, chat, or a short call | Share of good-fit leads |
| Book | Calendar invitation | Booked calls |
| Close | Sales conversation | Customers and revenue by source |

## Lead magnet ideas that work

- A checklist that solves one problem, like my [Growth Checklist](/growth-checklist)
- A price guide for your service in your area
- A short video class or a live session
- A template your audience would otherwise build themselves
- A free review or audit with a clear scope

The best lead magnets are quick to use and closely related to what you sell. A free ebook on a loosely related topic brings readers, not buyers.

## Short form or long form?

Fewer fields usually means more leads. More fields usually means better leads. If your team is drowning in poor enquiries, add a qualifying question, such as budget range or timeline. If your team has time for more calls, remove fields. Choose based on your sales capacity.

## Speed matters

A lead is most likely to answer right after they ask. That is why every funnel I build sends an immediate, personal reply and alerts your team. If you need help after the lead arrives, see the [AI follow-up system](/services/ai-follow-up-system).`,
    related: [
      { label: 'Sales funnel builder', href: '/services/sales-funnel-builder' },
      { label: 'AI lead generation', href: '/services/ai-lead-generation' },
      { label: 'Free resources', href: '/resources' },
    ],
    faqs: [
      { q: 'What is the difference between a lead generation funnel and a sales funnel?', a: 'A lead generation funnel ends when someone becomes a lead, usually by sharing their details or booking a call. A sales funnel continues to the purchase.' },
      { q: 'What makes a good lead magnet?', a: 'It solves one specific problem quickly, it is closely related to what you sell, and your ideal customer would genuinely want it.' },
      { q: 'How do I track where my leads come from?', a: 'Use UTM tags on every link and pass them into hidden form fields, so the source is saved on each contact in your CRM.' },
      { q: 'Do you run the ads too?', a: 'I focus on the funnel, follow-up, and tracking. I can work with your ads manager, or advise on the ad side as part of the plan.' },
    ],
  },
]
