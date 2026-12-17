import type { ServicePageData } from '../service-pages'

// Healthcare SEO cluster: the money page. Ahrefs, 17 Dec 2026: healthcare seo services 1.9K US / 600 UK (KD 9),
// seo services for healthcare 600 US / 250 UK, b2b healthcare seo services 100, healthcare local seo services 100,
// on page seo services healthcare 80, affordable healthcare seo services 60 UK. Parent topic: healthcare seo agency 3.9K.
// Supporting posts: what-are-healthcare-seo-services, medical-seo-guide, how-to-choose-a-healthcare-seo-agency.
// Health is a "Your Money or Your Life" topic: no invented results, clients, prices, or medical claims. Written for US and UK readers.

export const healthcarePages: ServicePageData[] = [
  {
    slug: 'healthcare-seo-services',
    name: 'Healthcare SEO Services',
    title: 'Healthcare SEO Services: More Patients From Google and AI',
    description: 'Healthcare SEO services for clinics, medical practices, dentists, therapists, and health brands. Rank in Google Maps, search, and AI answers with accurate, compliant content patients trust.',
    eyebrow: 'Healthcare SEO Services',
    h1: 'Healthcare SEO Services That Fill Your Appointment Book',
    heroText: 'Patients search before they book. They compare clinics on Google Maps, read your reviews, and ask AI tools who to trust. I help healthcare practices show up at every step, with content that is accurate, careful, and easy to book from.',
    cta: 'Get More Patient Bookings',
    whatHeading: 'What are healthcare SEO services?',
    what: [
      'Healthcare SEO services make a clinic, practice, or health brand show up when patients search for a treatment, a condition, or a provider near them. The work covers local SEO for Google Maps, treatment and condition pages, technical fixes, medical structured data, reviews, and content that answers patient questions accurately.',
      'Health is a topic where Google holds pages to a higher standard, because wrong information can hurt people. Google calls these "Your Money or Your Life" topics and looks for clear signs of experience, expertise, and trust. Good healthcare SEO builds those signs into every page: who wrote it, who reviewed it, and why a patient should believe it.',
    ],
    forYou: [
      'Patients find competitors on Google Maps before they find you',
      'Your treatment pages are short, generic, or copied from suppliers',
      'Most new patients come from referrals, insurers, or paid ads, and you want your own steady flow',
      'You run several locations or practitioners and only one of them shows up',
      'You want to appear when patients ask ChatGPT or Google’s AI for a recommendation',
    ],
    includedHeading: 'What my healthcare SEO services include',
    includedIntro: 'Built around how patients actually choose a provider.',
    included: [
      { title: 'Healthcare local SEO', body: 'Google Business Profile for each location and practitioner, the right categories, services, opening hours, photos, and consistent listings on health directories.' },
      { title: 'On-page SEO for treatments', body: 'One clear page per treatment, service, and condition you want patients for, with plain-English answers, costs or how to check them, and an easy way to book.' },
      { title: 'Trust and expertise signals', body: 'Author and clinical reviewer details, qualifications, registrations, review dates, and sources, so Google and patients can see who stands behind the advice.' },
      { title: 'Technical SEO and medical schema', body: 'Speed, mobile, indexing, and structured data such as MedicalClinic, Physician, and FAQ markup so search engines understand who you are and what you offer.' },
      { title: 'Reviews and reputation', body: 'A steady, compliant way to ask for reviews, and replies that never confirm someone is a patient or discuss their care.' },
      { title: 'Privacy-aware tracking', body: 'Calls, forms, and bookings tracked by page and search, set up so health details are not sent to ad or analytics platforms.' },
    ],
    process: [
      { title: 'Audit', body: 'Your site, Google Business Profiles, rankings, reviews, and the practices winning the patients you want.' },
      { title: 'Plan', body: 'The treatments, locations, and questions that bring bookings, ranked by value and how soon they can pay off.' },
      { title: 'Build', body: 'Page fixes and new pages, written by me and checked by a clinician on your team before they go live.' },
      { title: 'Report', body: 'Monthly rankings, traffic, calls, and bookings in plain English, plus what happens next.' },
    ],
    extraHeading: 'Healthcare SEO has rules other industries don’t',
    extra: [
      'Health marketing is regulated. Claims about treatments and results have to be accurate and supportable, some medicines can’t be promoted to the public, and professional bodies set their own advertising rules. Your SEO content has to sell without crossing those lines, so I keep claims factual and your clinicians sign off on anything clinical.',
      'Patient privacy matters just as much. Tracking pixels and chat tools on pages about conditions or bookings can pass sensitive information to third parties. I set up measurement that avoids this, and your compliance or data protection lead has the final say.',
    ],
    body: `## Healthcare SEO for every kind of practice

| Practice type | What usually moves the needle first |
| Private clinics and medical practices | Google Business Profile per location, one page per treatment, and reviews |
| Dentists and orthodontists | Treatment pages for implants, aligners, and cosmetic work, plus local map rankings |
| Physiotherapy, chiropractic, and therapy | Condition pages that answer "can this help my...?" questions and lead to a booking |
| Mental health and counselling | Careful, accurate content, practitioner profiles, and privacy-first enquiry forms |
| Aesthetics and cosmetic clinics | Honest treatment pages that stay within advertising rules, with before-and-after photos used carefully |
| Multi-location groups and hospitals | Location and practitioner pages at scale, without thin duplicates |

## B2B healthcare SEO

Not every healthcare business sells to patients. Medical device makers, health software companies, labs, and suppliers sell to clinicians, buyers, and procurement teams. B2B healthcare SEO targets the searches those people make, explains complex products clearly, and turns visits into demo requests and sales conversations. See also my [B2B SEO service](/services/seo-for-b2b).

## Affordable healthcare SEO, without cutting corners

Cost depends on how many locations, practitioners, and treatments you want to rank for, and how competitive your area is. A single clinic in a smaller town needs far less than a multi-site group in a big city. I start with an audit so you see exactly what needs doing and can choose the pieces that pay off first. Be wary of anyone who guarantees rankings or offers cheap bulk content: in healthcare, thin or inaccurate pages can hurt you.

## Learn more about healthcare SEO

- [What are healthcare SEO services? What you get and what to avoid](/blog/what-are-healthcare-seo-services)
- [Medical SEO: how clinics and practices rank on Google and AI search](/blog/medical-seo-guide)
- [How to choose a healthcare SEO agency, with red flags to watch for](/blog/how-to-choose-a-healthcare-seo-agency)`,
    related: [
      { label: 'Local SEO', href: '/services/local-seo-specialist' },
      { label: 'Reputation management', href: '/services/reputation-management' },
      { label: 'GEO consulting', href: '/services/geo-consulting' },
      { label: 'SEO for B2B', href: '/services/seo-for-b2b' },
      { label: 'SEO consulting', href: '/services/seo-consulting' },
    ],
    faqs: [
      { q: 'What are healthcare SEO services?', a: 'Healthcare SEO services help clinics, practices, and health brands rank on Google and appear in AI answers when patients search for treatments, conditions, or providers. They include local SEO, treatment pages, technical fixes, medical schema, reviews, and trustworthy content.' },
      { q: 'How is healthcare SEO different from regular SEO?', a: 'Google treats health as a high-stakes topic, so it looks harder for expertise and trust: qualified authors or reviewers, accurate content, and a real, verifiable practice. Health advertising rules and patient privacy also limit what you can say and track.' },
      { q: 'How long does healthcare SEO take to work?', a: 'Google Business Profile and page fixes often bring more calls within a few months. Ranking for competitive treatments in big cities usually takes six months or more of steady work on content, reviews, and links.' },
      { q: 'How much do healthcare SEO services cost?', a: 'It depends on how many locations, practitioners, and treatments you want to rank for and how competitive your area is. A single local clinic needs much less than a multi-site group. An audit shows what is worth doing first.' },
      { q: 'Who writes the medical content?', a: 'I write and structure the pages for search and for patients, and a qualified clinician on your team reviews anything clinical before it goes live, with their name and review date shown on the page.' },
      { q: 'Is healthcare SEO safe for patient privacy?', a: 'It should be. SEO does not need patient data. I set up tracking so health details are not sent to ad or analytics tools, avoid confirming patients in review replies, and leave final sign-off to your compliance lead.' },
    ],
  },
]
