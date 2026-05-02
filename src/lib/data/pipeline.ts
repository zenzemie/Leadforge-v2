/**
 * Lead Discovery Pipeline
 * Orchestrates data collection from multiple sources, normalization, and scoring
 */

import { GooglePlacesClient, GooglePlacesSearchResult, extractDomainFromGooglePlaces } from './sources/google-places'
import { ApolloClient, ApolloOrganization, ApolloContact } from './sources/apollo'
import { ProxycurlClient, ProxycurlProfile, ProxycurlCompany } from './sources/proxycurl'
import { BuiltWithClient, BuiltWithTechProfile } from './sources/builtwith'
import { SEMrushClient, SEMrushDomainReport, normalizeDomain } from './sources/semrush'
import { 
  NormalizedLead, 
  NormalizedContact,
  normalizeCompanyName,
  normalizeIndustry,
  mergeLeads,
  isSameCompany,
  cleanTextField
} from './normalizer'
import { calculateLeadScore, shouldAutoEnqueue, getLeadTier } from './scoring'

export interface PipelineConfig {
  googlePlacesApiKey?: string
  apolloApiKey?: string
  proxycurlApiKey?: string
  builtWithApiKey?: string
  semrushApiKey?: string
}

export interface PipelineResult {
  leads: NormalizedLead[]
  statistics: {
    total: number
    highQuality: number
    averageScore: number
    bySource: Record<string, number>
    byTier: Record<string, number>
  }
  errors: string[]
}

export class LeadDiscoveryPipeline {
  private googlePlaces?: GooglePlacesClient
  private apollo?: ApolloClient
  private proxycurl?: ProxycurlClient
  private builtWith?: BuiltWithClient
  private semrush?: SEMrushClient

  constructor(config: PipelineConfig) {
    if (config.googlePlacesApiKey) {
      this.googlePlaces = new GooglePlacesClient({ apiKey: config.googlePlacesApiKey })
    }
    if (config.apolloApiKey) {
      this.apollo = new ApolloClient({ apiKey: config.apolloApiKey })
    }
    if (config.proxycurlApiKey) {
      this.proxycurl = new ProxycurlClient({ apiKey: config.proxycurlApiKey })
    }
    if (config.builtWithApiKey) {
      this.builtWith = new BuiltWithClient({ apiKey: config.builtWithApiKey })
    }
    if (config.semrushApiKey) {
      this.semrush = new SEMrushClient({ apiKey: config.semrushApiKey })
    }
  }

  /**
   * Discover leads from Google Places by category and location
   */
  async discoverFromGooglePlaces(
    category: string,
    city: string,
    state: string,
    maxResults = 50
  ): Promise<Partial<NormalizedLead>[]> {
    if (!this.googlePlaces) {
      throw new Error('Google Places API not configured')
    }

    const results = await this.googlePlaces.searchByCategory(category, city, state)
    const leads: Partial<NormalizedLead>[] = []

    for (const place of results.slice(0, maxResults)) {
      const domain = extractDomainFromGooglePlaces(place.website)
      
      const lead: Partial<NormalizedLead> = {
        id: `gp_${place.placeId}`,
        name: place.name,
        company: place.name,
        domain: domain || '',
        industry: normalizeIndustry(category),
        website: place.website || null,
        phone: place.phoneNumber || null,
        location: {
          address: place.address,
          city,
          state,
          country: 'USA',
        },
        googleRating: place.rating || null,
        googleReviewCount: place.reviewCount || null,
        sources: ['google_places'],
        discoveredAt: new Date().toISOString(),
      }

      if (domain) {
        leads.push(lead)
      }
    }

    return leads
  }

  /**
   * Enrich a lead with Apollo organization data
   */
  async enrichWithApollo(lead: Partial<NormalizedLead>): Promise<Partial<NormalizedLead>> {
    if (!this.apollo || !lead.domain) return lead

    try {
      const org = await this.apollo.enrichOrganization(lead.domain)
      
      if (org) {
        // Find key contacts
        const contacts = await this.apollo.getOrganizationContacts(org.id, ['CEO', 'Owner', 'Marketing Manager'])
        
        return {
          ...lead,
          company: org.name || lead.company,
          employeeCount: org.employeeCount || lead.employeeCount,
          industry: org.industry ? normalizeIndustry(org.industry) : lead.industry,
          linkedinUrl: org.linkedinUrl || lead.linkedinUrl,
          annualRevenue: org.estimatedRevenue || lead.annualRevenue,
          contacts: contacts.map(this.mapApolloContact),
          sources: [...(lead.sources || []), 'apollo'],
        }
      }
    } catch (error) {
      console.error(`Apollo enrichment failed for ${lead.domain}:`, error)
    }

    return lead
  }

  private mapApolloContact(contact: ApolloContact): NormalizedContact {
    return {
      name: contact.name,
      title: contact.title,
      email: contact.email || null,
      phone: contact.phoneNumber || null,
      linkedinUrl: contact.linkedinUrl || null,
      seniority: contact.seniority || null,
      department: contact.department || null,
      verified: contact.verified || false,
    }
  }

  /**
   * Enrich a lead with BuiltWith tech stack data
   */
  async enrichWithBuiltWith(lead: Partial<NormalizedLead>): Promise<Partial<NormalizedLead>> {
    if (!this.builtWith || !lead.domain) return lead

    try {
      const techProfile = await this.builtWith.getTechProfile(lead.domain)
      
      if (techProfile) {
        const techIssues: string[] = []
        
        // Check for outdated tech
        if (techProfile.technologies.some(t => 
          t.name.toLowerCase().includes('php') && 
          (t.name.includes('5.') || t.name.includes('7.0'))
        )) {
          techIssues.push('Outdated PHP detected')
        }

        // Check for missing pixels
        const hasPixel = techProfile.technologies.some(t => 
          t.name.toLowerCase().includes('facebook') || 
          t.name.toLowerCase().includes('google tag')
        )
        if (!hasPixel) {
          techIssues.push('No conversion pixels')
        }

        // Check for mobile
        const hasMobile = techProfile.technologies.some(t => 
          t.name.toLowerCase().includes('mobile') || t.name.toLowerCase().includes('amp')
        )
        if (!hasMobile) {
          techIssues.push('No mobile optimization')
        }

        return {
          ...lead,
          techStack: techProfile.technologies.map(t => t.name),
          hasOutdatedTech: techIssues.length > 0,
          techIssues,
          sources: [...(lead.sources || []), 'builtwith'],
        }
      }
    } catch (error) {
      console.error(`BuiltWith enrichment failed for ${lead.domain}:`, error)
    }

    return lead
  }

  /**
   * Enrich a lead with SEMrush marketing data
   */
  async enrichWithSEMrush(lead: Partial<NormalizedLead>): Promise<Partial<NormalizedLead>> {
    if (!this.semrush || !lead.domain) return lead

    try {
      const domainReport = await this.semrush.getDomainOverview(lead.domain)
      
      return {
        ...lead,
        organicTraffic: domainReport.organicTraffic || null,
        adSpend: domainReport.estimatedAdSpend || null,
        sources: [...(lead.sources || []), 'semrush'],
      }
    } catch (error) {
      console.error(`SEMrush enrichment failed for ${lead.domain}:`, error)
    }

    return lead
  }

  /**
   * Enrich a contact with LinkedIn profile data via Proxycurl
   */
  async enrichContactWithLinkedIn(contact: NormalizedContact): Promise<NormalizedContact> {
    if (!this.proxycurl || !contact.linkedinUrl) return contact

    try {
      const profile = await this.proxycurl.getProfile(contact.linkedinUrl)
      
      if (profile) {
        return {
          ...contact,
          name: profile.name || contact.name,
          phone: profile.phoneNumber || contact.phone,
          verified: true, // LinkedIn verification is strong signal
        }
      }
    } catch (error) {
      console.error(`Proxycurl enrichment failed for ${contact.linkedinUrl}:`, error)
    }

    return contact
  }

  /**
   * Full enrichment pipeline for a single lead
   */
  async enrichLead(lead: Partial<NormalizedLead>): Promise<NormalizedLead> {
    let enrichedLead = { ...lead }

    // Enrich with Apollo (org + contacts)
    enrichedLead = await this.enrichWithApollo(enrichedLead)
    
    // Enrich with BuiltWith (tech stack)
    enrichedLead = await this.enrichWithBuiltWith(enrichedLead)
    
    // Enrich with SEMrush (marketing metrics)
    enrichedLead = await this.enrichWithSEMrush(enrichedLead)

    // Calculate score
    const { score, breakdown } = calculateLeadScore(enrichedLead)

    // Create normalized lead with all data
    const normalized: NormalizedLead = {
      id: enrichedLead.id || `lead_${Date.now()}`,
      name: enrichedLead.name || enrichedLead.company || 'Unknown',
      email: enrichedLead.contacts?.[0]?.email || null,
      phone: enrichedLead.phone || enrichedLead.contacts?.[0]?.phone || null,
      company: enrichedLead.company || 'Unknown',
      domain: enrichedLead.domain || '',
      industry: enrichedLead.industry || 'other',
      location: enrichedLead.location || {
        address: null,
        city: null,
        state: null,
        country: null,
      },
      employeeCount: enrichedLead.employeeCount || null,
      annualRevenue: enrichedLead.annualRevenue || null,
      website: enrichedLead.website || null,
      linkedinUrl: enrichedLead.linkedinUrl || null,
      googleRating: enrichedLead.googleRating || null,
      googleReviewCount: enrichedLead.googleReviewCount || null,
      techStack: enrichedLead.techStack || [],
      hasOutdatedTech: enrichedLead.hasOutdatedTech || false,
      techIssues: enrichedLead.techIssues || [],
      organicTraffic: enrichedLead.organicTraffic || null,
      adSpend: enrichedLead.adSpend || null,
      contacts: enrichedLead.contacts || [],
      score,
      scoreBreakdown: breakdown,
      sources: enrichedLead.sources || ['unknown'],
      discoveredAt: enrichedLead.discoveredAt || new Date().toISOString(),
      enrichedAt: new Date().toISOString(),
    }

    return normalized
  }

  /**
   * Run discovery and enrichment for a batch of leads
   */
  async runFullPipeline(googleResults: Partial<NormalizedLead>[]): Promise<PipelineResult> {
    const enrichedLeads: NormalizedLead[] = []
    const errors: string[] = []

    for (const lead of googleResults) {
      try {
        const enriched = await this.enrichLead(lead)
        enrichedLeads.push(enriched)
      } catch (error) {
        errors.push(`Failed to enrich lead ${lead.domain}: ${error}`)
      }
    }

    // Deduplicate by domain
    const deduplicated = this.deduplicateLeads(enrichedLeads)

    // Calculate statistics
    const statistics = this.calculateStatistics(deduplicated)

    return {
      leads: deduplicated,
      statistics,
      errors,
    }
  }

  /**
   * Deduplicate leads by domain
   */
  private deduplicateLeads(leads: NormalizedLead[]): NormalizedLead[] {
    const domainMap = new Map<string, NormalizedLead[]>()

    // Group by normalized domain
    for (const lead of leads) {
      const normalizedDomain = normalizeDomain(lead.domain)
      if (normalizedDomain) {
        const existing = domainMap.get(normalizedDomain) || []
        existing.push(lead)
        domainMap.set(normalizedDomain, existing)
      }
    }

    // Merge leads with same domain
    const deduplicated: NormalizedLead[] = []
    for (const [, sameDomainLeads] of domainMap) {
      if (sameDomainLeads.length === 1) {
        deduplicated.push(sameDomainLeads[0])
      } else {
        // Merge multiple leads from same domain
        const merged = mergeLeads(sameDomainLeads)
        // Recalculate score after merge
        const { score, breakdown } = calculateLeadScore(merged)
        deduplicated.push({
          ...merged,
          score,
          scoreBreakdown: breakdown,
        })
      }
    }

    return deduplicated
  }

  /**
   * Calculate statistics for a set of leads
   */
  private calculateStatistics(leads: NormalizedLead[]): PipelineResult['statistics'] {
    const bySource: Record<string, number> = {}
    const byTier: Record<string, number> = { hot: 0, warm: 0, cool: 0, cold: 0 }

    let totalScore = 0
    let highQuality = 0

    for (const lead of leads) {
      // Source counts
      for (const source of lead.sources) {
        bySource[source] = (bySource[source] || 0) + 1
      }

      // Tier counts
      const tier = getLeadTier(lead.score)
      byTier[tier]++

      // Score stats
      totalScore += lead.score

      // High quality (score >= 70)
      if (shouldAutoEnqueue(lead)) {
        highQuality++
      }
    }

    return {
      total: leads.length,
      highQuality,
      averageScore: leads.length > 0 ? Math.round(totalScore / leads.length) : 0,
      bySource,
      byTier,
    }
  }

  /**
   * Get leads ready for outreach (score >= 70)
   */
  getHighPriorityLeads(leads: NormalizedLead[]): NormalizedLead[] {
    return leads
      .filter(shouldAutoEnqueue)
      .sort((a, b) => b.score - a.score)
  }
}

/**
 * Factory function to create a configured pipeline
 */
export function createLeadDiscoveryPipeline(config: PipelineConfig): LeadDiscoveryPipeline {
  return new LeadDiscoveryPipeline(config)
}

/**
 * Quick enrichment for a single domain
 * Useful for on-demand lead enrichment
 */
export async function enrichSingleDomain(
  domain: string,
  config: PipelineConfig
): Promise<NormalizedLead | null> {
  const pipeline = new LeadDiscoveryPipeline(config)
  
  const baseLead: Partial<NormalizedLead> = {
    domain,
    sources: ['manual'],
    discoveredAt: new Date().toISOString(),
  }

  try {
    return await pipeline.enrichLead(baseLead)
  } catch (error) {
    console.error(`Failed to enrich domain ${domain}:`, error)
    return null
  }
}