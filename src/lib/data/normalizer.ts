/**
 * Lead Data Normalization Layer
 * Cleans, deduplicates, and standardizes lead data from multiple sources
 */

import { normalizeDomain } from '../sources/semrush'

export interface NormalizedLead {
  // Identity
  id: string
  name: string
  email: string | null
  phone: string | null
  
  // Company
  company: string
  domain: string
  industry: string
  
  // Location
  location: {
    address: string | null
    city: string | null
    state: string | null
    country: string | null
  }
  
  // Metrics
  employeeCount: number | null
  annualRevenue: number | null
  website: string | null
  
  // Online presence
  linkedinUrl: string | null
  googleRating: number | null
  googleReviewCount: number | null
  
  // Tech stack
  techStack: string[]
  hasOutdatedTech: boolean
  techIssues: string[]
  
  // Marketing signals
  organicTraffic: number | null
  adSpend: number | null
  
  // Contacts found
  contacts: NormalizedContact[]
  
  // Scoring
  score: number
  scoreBreakdown: ScoreBreakdown
  
  // Source tracking
  sources: string[]
  discoveredAt: string
  enrichedAt: string | null
}

export interface NormalizedContact {
  name: string
  title: string
  email: string | null
  phone: string | null
  linkedinUrl: string | null
  seniority: string | null
  department: string | null
  verified: boolean
}

export interface ScoreBreakdown {
  revenuePotential: number
  techGap: number
  reputationSignal: number
  engagementAccessibility: number
}

/**
 * Normalize company name - remove suffixes like LLC, Inc, etc. for matching
 */
export function normalizeCompanyName(name: string): string {
  return name
    .toLowerCase()
    .replace(/\s*(llc|inc|ltd|corp|corporation|co|company|group|gmbh|sarl)\s*/gi, '')
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
}

/**
 * Normalize email address
 */
export function normalizeEmail(email: string): string {
  return email.toLowerCase().trim()
}

/**
 * Normalize phone number
 */
export function normalizePhoneNumber(phone: string): string {
  return phone.replace(/[^0-9+]/g, '')
}

/**
 * Normalize domain
 */
export function normalizeWebsiteDomain(url: string): string {
  return normalizeDomain(url)
}

/**
 * Industry classification mapping
 */
const industryMappings: Record<string, string> = {
  'restaurant': 'restaurant',
  'food': 'restaurant',
  'dining': 'restaurant',
  'hotel': 'hotel',
  'hospitality': 'hotel',
  'lodging': 'hotel',
  'ecommerce': 'ecommerce',
  'e-commerce': 'ecommerce',
  'shop': 'ecommerce',
  'retail': 'ecommerce',
  'healthcare': 'healthcare',
  'medical': 'healthcare',
  'health': 'healthcare',
  'real estate': 'real_estate',
  'realestate': 'real_estate',
  'property': 'real_estate',
  'saas': 'saas',
  'software': 'saas',
  'technology': 'saas',
  'tech': 'saas',
}

/**
 * Map industry string to standard classification
 */
export function normalizeIndustry(industry: string): string {
  const normalized = industry.toLowerCase()
  
  for (const [key, value] of Object.entries(industryMappings)) {
    if (normalized.includes(key)) {
      return value
    }
  }
  
  return 'other'
}

/**
 * Calculate company size category from employee count
 */
export function estimateCompanySize(employeeCount: number | null): 'startup' | 'small' | 'medium' | 'enterprise' {
  if (!employeeCount) return 'startup'
  if (employeeCount <= 10) return 'startup'
  if (employeeCount <= 50) return 'small'
  if (employeeCount <= 200) return 'medium'
  return 'enterprise'
}

/**
 * Merge multiple leads into a single normalized lead
 * Used for deduplication when the same company is found via multiple sources
 */
export function mergeLeads(leads: Partial<NormalizedLead>[]): NormalizedLead {
  // Start with most recent as base
  const sorted = [...leads].sort((a, b) => 
    new Date(b.discoveredAt || 0).getTime() - new Date(a.discoveredAt || 0).getTime()
  )
  const base = sorted[0]

  // Collect unique values from all sources
  const allEmails = leads.map(l => l.email).filter(Boolean) as string[]
  const allPhones = leads.map(l => l.phone).filter(Boolean) as string[]
  const allContacts = leads.flatMap(l => l.contacts || [])
  const allSources = [...new Set(leads.flatMap(l => l.sources || []))]
  const allTechStack = [...new Set(leads.flatMap(l => l.techStack || []))]
  
  // Merge tech issues
  const allTechIssues = [...new Set(leads.flatMap(l => l.techIssues || []))]
  const hasOutdatedTech = leads.some(l => l.hasOutdatedTech)

  // Use highest score
  const maxScore = Math.max(...leads.map(l => l.score).filter(Boolean), 0)

  // Build merged location
  const location = {
    address: base.location?.address || null,
    city: base.location?.city || null,
    state: base.location?.state || null,
    country: base.location?.country || null,
  }

  return {
    id: base.id || generateLeadId(),
    name: base.name || 'Unknown',
    email: allEmails[0] || null,
    phone: allPhones[0] || null,
    company: base.company || 'Unknown',
    domain: base.domain || '',
    industry: base.industry || 'other',
    location,
    employeeCount: Math.max(...leads.map(l => l.employeeCount).filter(Boolean) as number[], 0) || null,
    annualRevenue: Math.max(...leads.map(l => l.annualRevenue).filter(Boolean) as number[], 0) || null,
    website: base.website || null,
    linkedinUrl: base.linkedinUrl || null,
    googleRating: base.googleRating || null,
    googleReviewCount: base.googleReviewCount || null,
    techStack: allTechStack,
    hasOutdatedTech,
    techIssues: allTechIssues,
    organicTraffic: Math.max(...leads.map(l => l.organicTraffic).filter(Boolean) as number[], 0) || null,
    adSpend: Math.max(...leads.map(l => l.adSpend).filter(Boolean) as number[], 0) || null,
    contacts: dedupeContacts(allContacts),
    score: maxScore,
    scoreBreakdown: base.scoreBreakdown || { revenuePotential: 0, techGap: 0, reputationSignal: 0, engagementAccessibility: 0 },
    sources: allSources,
    discoveredAt: base.discoveredAt || new Date().toISOString(),
    enrichedAt: leads.some(l => l.enrichedAt) ? new Date().toISOString() : null,
  }
}

/**
 * Deduplicate contacts by email
 */
function dedupeContacts(contacts: NormalizedContact[]): NormalizedContact[] {
  const seen = new Set<string>()
  return contacts.filter(c => {
    if (!c.email) return true // Keep contacts without email
    if (seen.has(c.email)) return false
    seen.add(c.email)
    return true
  })
}

/**
 * Generate unique lead ID
 */
function generateLeadId(): string {
  return `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Check if two leads likely represent the same company
 */
export function isSameCompany(lead1: Partial<NormalizedLead>, lead2: Partial<NormalizedLead>): boolean {
  // Check domain match
  if (lead1.domain && lead2.domain) {
    if (normalizeWebsiteDomain(lead1.domain) === normalizeWebsiteDomain(lead2.domain)) {
      return true
    }
  }
  
  // Check normalized company name match
  if (lead1.company && lead2.company) {
    if (normalizeCompanyName(lead1.company) === normalizeCompanyName(lead2.company)) {
      return true
    }
  }
  
  return false
}

/**
 * Validate lead data completeness
 */
export function validateLeadCompleteness(lead: Partial<NormalizedLead>): {
  isComplete: boolean
  missingFields: string[]
} {
  const missingFields: string[] = []
  
  if (!lead.company && !lead.domain) missingFields.push('company or domain')
  if (!lead.industry) missingFields.push('industry')
  if (!lead.email) missingFields.push('email')
  
  const isComplete = missingFields.length === 0
  
  return { isComplete, missingFields }
}

/**
 * Clean text fields - remove extra whitespace, control characters
 */
export function cleanTextField(text: string | null | undefined): string | null {
  if (!text) return null
  return text
    .replace(/[\x00-\x1F\x7F]/g, '') // Remove control characters
    .replace(/\s+/g, ' ')            // Normalize whitespace
    .trim()
}

/**
 * Merge contact data with verification status
 */
export function mergeContactData(primary: NormalizedContact, secondary: Partial<NormalizedContact>): NormalizedContact {
  return {
    name: primary.name || secondary.name || '',
    title: primary.title || secondary.title || '',
    email: primary.email || secondary.email || null,
    phone: primary.phone || secondary.phone || null,
    linkedinUrl: primary.linkedinUrl || secondary.linkedinUrl || null,
    seniority: primary.seniority || secondary.seniority || null,
    department: primary.department || secondary.department || null,
    verified: primary.verified || secondary.verified || false,
  }
}