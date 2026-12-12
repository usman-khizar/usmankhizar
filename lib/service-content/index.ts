import type { ServicePageData } from '../service-pages'
import { gohighlevelPages } from './gohighlevel'
import { voicePages } from './ai-voice'
import { automationPages } from './automation'
import { crmPages } from './crm'

export const extraServicePages: ServicePageData[] = [...gohighlevelPages, ...voicePages, ...automationPages, ...crmPages]

export function getServicePage(slug: string) {
  return extraServicePages.find((p) => p.slug === slug)
}
