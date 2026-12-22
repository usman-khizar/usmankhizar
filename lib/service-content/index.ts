import type { ServicePageData } from '../service-pages'
import { gohighlevelPages } from './gohighlevel'
import { voicePages } from './ai-voice'
import { automationPages } from './automation'
import { crmPages } from './crm'
import { industryPages } from './industries'
import { locationPages } from './locations'
import { adsPages } from './ads'
import { healthcarePages } from './healthcare'
import { migrationPages } from './migration'

export const extraServicePages: ServicePageData[] = [...gohighlevelPages, ...voicePages, ...automationPages, ...crmPages, ...industryPages, ...locationPages, ...adsPages, ...healthcarePages, ...migrationPages]

export function getServicePage(slug: string) {
  return extraServicePages.find((p) => p.slug === slug)
}
