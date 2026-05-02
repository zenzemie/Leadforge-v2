/**
 * BuiltWith API Integration
 * Primary Purpose: Technical stack analysis and pain point identification
 */

export interface BuiltWithConfig {
  apiKey: string
  baseUrl?: string
}

export interface BuiltWithTechProfile {
  domain: string
  technologies: BuiltWithTechnology[]
  summary: {
    cms?: string
    analytics?: string[]
    crm?: string
    paymentProcessors?: string[]
    marketingTools?: string[]
    frameworks?: string[]
    javascriptFrameworks?: string[]
  }
}

export interface BuiltWithTechnology {
  name: string
  categories: string[]
  firstDetected?: string
  lastDetected?: string
  versions?: string[]
}

export class BuiltWithClient {
  private apiKey: string
  private baseUrl = 'https://api.builtwith.com/v2'

  constructor(config: BuiltWithConfig) {
    this.apiKey = config.apiKey
  }

  /**
   * Get technology profile for a domain
   */
  async getTechProfile(domain: string): Promise<BuiltWithTechProfile | null> {
    const response = await fetch(`${this.baseUrl}/api.json`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
      },
      params: {
        KEY: this.apiKey,
        d: domain,
        MEDIUM: '1',
        TOP: '1',
      },
    })

    if (!response.ok) {
      console.error(`BuiltWith API failed: ${response.statusText}`)
      return null
    }

    const data = await response.json()
    
    if (!data.Results || data.Results.length === 0) {
      return null
    }

    const result = data.Results[0]
    const techniques = result.Techniques || []
    
    // Categorize technologies
    const summary = {
      cms: this.extractCategory(techniques, ['Content Management', 'WordPress', 'Shopify', 'Wix']),
      analytics: this.extractCategory(techniques, ['Analytics', 'Tag Manager']),
      crm: this.extractCategory(techniques, ['CRM']),
      paymentProcessors: this.extractCategory(techniques, ['Payment Processor', 'Ecommerce', 'Payments']),
      marketingTools: this.extractCategory(techniques, ['Marketing', 'Email', 'Chat']),
      frameworks: this.extractCategory(techniques, ['JavaScript', 'Web Framework']),
      javascriptFrameworks: this.extractCategory(techniques, ['JavaScript Framework']),
    }

    return {
      domain,
      technologies: techniques.map((t: any) => ({
        name: t.Name,
        categories: t.Categories?.map((c: any) => c.Name) || [],
        firstDetected: t.FirstDetected,
        lastDetected: t.LastDetected,
        versions: t.Versions,
      })),
      summary,
    }
  }

  private extractCategory(techniques: any[], keywords: string[]): string | undefined {
    for (const tech of techniques) {
      const name = tech.Name || ''
      for (const keyword of keywords) {
        if (name.toLowerCase().includes(keyword.toLowerCase())) {
          return name
        }
      }
    }
    return undefined
  }

  private extractCategoryArray(techniques: any[], keywords: string[]): string[] {
    const results: string[] = []
    for (const tech of techniques) {
      const name = tech.Name || ''
      for (const keyword of keywords) {
        if (name.toLowerCase().includes(keyword.toLowerCase())) {
          results.push(name)
          break
        }
      }
    }
    return results
  }

  /**
   * Check if a domain has outdated technology
   */
  async detectOutdatedTech(domain: string): Promise<{
    hasOutdatedTech: boolean
    issues: string[]
  }> {
    const profile = await this.getTechProfile(domain)
    
    if (!profile) {
      return { hasOutdatedTech: false, issues: [] }
    }

    const issues: string[] = []
    const techNames = profile.technologies.map(t => t.name.toLowerCase())

    // Check for outdated PHP versions
    if (techNames.some(t => t.includes('php') && (t.includes('5.') || t.includes('7.0') || t.includes('7.1')))) {
      issues.push('Outdated PHP version detected')
    }

    // Check for outdated WordPress
    if (techNames.some(t => t.includes('wordpress') && t.includes('old'))) {
      issues.push('Outdated WordPress version')
    }

    // Check for missing mobile optimization
    if (!techNames.some(t => t.includes('mobile') || t.includes('AMP'))) {
      issues.push('No mobile optimization detected')
    }

    // Check for missing conversion pixels
    if (!techNames.some(t => t.includes('facebook pixel') || t.includes('google tag'))) {
      issues.push('No conversion tracking pixels')
    }

    // Check for missing CRM
    if (!profile.summary.crm) {
      issues.push('No CRM detected')
    }

    return {
      hasOutdatedTech: issues.length > 0,
      issues,
    }
  }

  /**
   * Get marketing tech stack
   */
  async getMarketingStack(domain: string): Promise<{
    analytics: string[]
    marketingAutomation: string[]
    email: string[]
  }> {
    const profile = await this.getTechProfile(domain)
    
    if (!profile) {
      return { analytics: [], marketingAutomation: [], email: [] }
    }

    return {
      analytics: profile.summary.analytics || [],
      marketingAutomation: profile.summary.marketingTools || [],
      email: profile.summary.marketingTools?.filter(t => 
        t.toLowerCase().includes('email') || t.toLowerCase().includes('mail')
      ) || [],
    }
  }
}