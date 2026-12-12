/** Automation, CRM, and GoHighLevel services, grouped as in the Services menu. Used by the navbar, services hub, and footer. */
export interface MenuGroup {
  title: string
  links: { label: string; href: string }[]
}

export const serviceMenu: MenuGroup[] = [
  {
    title: 'AI Voice and Calls',
    links: [
      { label: 'AI Voice Agents', href: '/services/ai-voice-agents' },
      { label: 'AI Receptionist', href: '/services/ai-receptionist' },
      { label: 'AI Calling Bots', href: '/services/ai-calling-bots' },
      { label: 'AI Appointment Booking', href: '/services/ai-appointment-booking' },
      { label: 'AI SDR', href: '/services/ai-sdr' },
      { label: 'AI Customer Support', href: '/services/ai-customer-support' },
      { label: 'Vapi Integration', href: '/services/vapi-integration' },
      { label: 'Retell AI Setup', href: '/services/retell-ai-setup' },
    ],
  },
  {
    title: 'AI and Automation',
    links: [
      { label: 'AI Automation Services', href: '/services/ai-automation' },
      { label: 'AI Chatbots', href: '/services/ai-chatbots' },
      { label: 'WhatsApp Automation', href: '/services/whatsapp-automation' },
      { label: 'AI Lead Generation', href: '/services/ai-lead-generation' },
      { label: 'AI Follow-Up System', href: '/services/ai-follow-up-system' },
      { label: 'Workflow Automation', href: '/services/workflow-automation' },
      { label: 'Marketing Automation', href: '/services/marketing-automation' },
      { label: 'Email and SMS Marketing', href: '/services/email-sms-marketing' },
    ],
  },
  {
    title: 'GoHighLevel',
    links: [
      { label: 'GoHighLevel Expert', href: '/services/gohighlevel-expert' },
      { label: 'GoHighLevel Consultant', href: '/services/gohighlevel-consultant' },
      { label: 'GoHighLevel Setup', href: '/services/gohighlevel-setup' },
      { label: 'GoHighLevel Automation', href: '/services/gohighlevel-automation' },
      { label: 'GoHighLevel AI', href: '/services/gohighlevel-ai' },
      { label: 'GoHighLevel Audit', href: '/services/gohighlevel-audit' },
      { label: 'GoHighLevel Support', href: '/services/gohighlevel-support' },
      { label: 'GoHighLevel Migration', href: '/services/gohighlevel-migration' },
      { label: 'GoHighLevel Integration', href: '/services/gohighlevel-integration' },
      { label: 'Snapshots', href: '/services/gohighlevel-snapshot' },
      { label: 'SaaS Mode', href: '/services/gohighlevel-saas-mode' },
      { label: 'White Label', href: '/services/gohighlevel-white-label' },
      { label: 'Courses and Memberships', href: '/services/gohighlevel-courses' },
      { label: 'Virtual Assistant', href: '/services/gohighlevel-virtual-assistant' },
    ],
  },
  {
    title: 'CRM, Funnels and Web',
    links: [
      { label: 'CRM Setup', href: '/services/crm-setup' },
      { label: 'CRM Automation', href: '/services/crm-automation' },
      { label: 'CRM Migration', href: '/services/crm-migration' },
      { label: 'Make.com Automation', href: '/services/make-automation' },
      { label: 'Zapier Automation', href: '/services/zapier-automation' },
      { label: 'n8n Automation', href: '/services/n8n-automation' },
      { label: 'API Integration', href: '/services/api-integration' },
      { label: 'Sales Funnel Builder', href: '/services/sales-funnel-builder' },
      { label: 'Lead Generation Funnel', href: '/services/lead-generation-funnel' },
      { label: 'Website Design', href: '/services/website-design' },
    ],
  },
]

/** The search marketing services, shown as a short fifth column in the navbar menu. */
export const searchMenu: MenuGroup = {
  title: 'SEO and AI Search',
  links: [
    { label: 'SEO Consulting', href: '/services/seo-consulting' },
    { label: 'GEO: AI Search', href: '/services/geo-consulting' },
    { label: 'AEO Consulting', href: '/services/aeo-consulting' },
    { label: 'Local SEO', href: '/services/local-seo-specialist' },
    { label: 'Reputation Management', href: '/services/reputation-management' },
  ],
}
