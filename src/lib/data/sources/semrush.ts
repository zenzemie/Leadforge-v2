/**
 * SEMrush API Integration
 * Primary Purpose: Marketing performance and competitive positioning
 */

export interface SEMrushConfig {
  apiKey: string
  baseUrl?: string
}

export interface SEMrushDomainReport {
  domain: string
  rank?: number
  organicTraffic?: number
  organicKeywords?: number
  adTraffic?: number
  adKeywords?: number
  estimatedAdSpend?: number
  topOrganicKeywords?: Array<{
    keyword: string
    position: number
    volume: number
  }>
  topPaidKeywords?: Array<{
    keyword: string
    position: number
    volume: number
    cost: number
  }>
  competitors?: string[]
}

export class SEMrushClient {
  private apiKey: string
  private baseUrl = 'https://api.semrush.com'

  constructor(config: SEMrushConfig) {
    this.apiKey = config.apiKey
  }

  /**
   * Get domain ranks and traffic metrics
   */
  async getDomainRanks(domain: string): Promise<SEMrushDomainReport> {
    const params = new URLSearchParams({
      key: this.apiKey,
      type: 'domain_ranks',
      domain,
      display_limit: '10',
      display_offset: '0',
      fields: 'Domain,Rank,Organic_traffic,Organic_keywords,Ad_traffic,Ad_keywords',
    })
    const response = await fetch(`${this.baseUrl}?${params.toString()}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`SEMrush domain ranks failed: ${response.statusText}`)
    }

    const data = await response.json()
    
    if (data.error) {
      throw new Error(`SEMrush error: ${data.error}`)
    }

    const result = data.results?.[0] || {}
    
    return {
      domain,
      rank: result.Rank,
      organicTraffic: result.Organic_traffic,
      organicKeywords: result.Organic_keywords,
      adTraffic: result.Ad_traffic,
      adKeywords: result.Ad_keywords,
    }
  }

  /**
   * Get domain advertising data (ad spend)
   */
  async getDomainAdwords(domain: string): Promise<{
    estimatedAdSpend: number
    topPaidKeywords: SEMrushDomainReport['topPaidKeywords']
  }> {
    const params = new URLSearchParams({
      key: this.apiKey,
      type: 'domain_adwords',
      domain,
      display_limit: '10',
      fields: 'Phrase,Position,Search Volume,Cpc',
    })
    const response = await fetch(`${this.baseUrl}?${params.toString()}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`SEMrush adwords failed: ${response.statusText}`)
    }

    const data = await response.json()
    
    if (data.error) {
      throw new Error(`SEMrush error: ${data.error}`)
    }

    const results = data.results || []
    let totalCpcSpend = 0
    
    const topPaidKeywords = results.map((r: any) => {
      const cpc = r.Cpc || 0
      const volume = r['Search Volume'] || 0
      totalCpcSpend += cpc * volume * 0.3 // Estimate based on typical CTR
      return {
        keyword: r.Phrase,
        position: r.Position,
        volume,
        cost: cpc,
      }
    })

    return {
      estimatedAdSpend: totalCpcSpend,
      topPaidKeywords,
    }
  }

  /**
   * Get organic keywords
   */
  async getOrganicKeywords(domain: string): Promise<SEMrushDomainReport['topOrganicKeywords']> {
    const params = new URLSearchParams({
      key: this.apiKey,
      type: 'domain_organic',
      domain,
      display_limit: '10',
      fields: 'Phrase,Position,Search Volume',
    })
    const response = await fetch(`${this.baseUrl}?${params.toString()}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`SEMrush organic keywords failed: ${response.statusText}`)
    }

    const data = await response.json()
    
    if (data.error) {
      throw new Error(`SEMrush error: ${data.error}`)
    }

    return (data.results || []).map((r: any) => ({
      keyword: r.Phrase,
      position: r.Position,
      volume: r['Search Volume'],
    }))
  }

  /**
   * Get domain overview with all metrics
   */
  async getDomainOverview(domain: string): Promise<SEMrushDomainReport> {
    const [ranks, adwords] = await Promise.all([
      this.getDomainRanks(domain),
      this.getDomainAdwords(domain),
    ])

    return {
      ...ranks,
      estimatedAdSpend: adwords.estimatedAdSpend,
      topPaidKeywords: adwords.topPaidKeywords,
    }
  }

  /**
   * Estimate revenue potential based on traffic
   */
  estimateRevenuePotential(traffic: number, adSpend: number): number {
    // Very rough estimation - in reality this varies significantly by industry
    // Assuming average conversion rate of 2% and average order value of $100
    const monthlyOrganicValue = traffic * 0.02 * 100
    // Paid traffic has immediate value but costs money
    const monthlyPaidValue = Math.min(adSpend * 3, monthlyOrganicValue)
    
    return monthlyOrganicValue + monthlyPaidValue
  }
}

/**
 * Normalize domain format for API calls
 */
export function normalizeDomain(domain: string): string {
  // Remove protocol and www
  let normalized = domain
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/$/, '')
  
  return normalized
}