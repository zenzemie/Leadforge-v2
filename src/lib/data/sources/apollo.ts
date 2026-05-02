/**
 * Apollo.io API Integration
 * Primary Purpose: B2B organization mapping and verified contact discovery
 */

export interface ApolloConfig {
  apiKey: string
  baseUrl?: string
}

export interface ApolloOrganization {
  id: string
  name: string
  website: string
  industry?: string
  employeeCount?: number
  estimatedRevenue?: number
  city?: string
  state?: string
  country?: string
  linkedinUrl?: string
}

export interface ApolloContact {
  id: string
  firstName: string
  lastName: string
  name: string
  title: string
  email?: string
  phoneNumber?: string
  linkedinUrl?: string
  organizationId: string
  organizationName: string
  seniority?: string
  department?: string
  verified?: boolean
}

export interface ApolloSearchParams {
  domains?: string[]
  organizations?: string[]
  titles?: string[]
  personLocations?: string[]
  industries?: string[]
  employeeRanges?: string[]
}

export class ApolloClient {
  private apiKey: string
  private baseUrl = 'https://api.apollo.io/v1'

  constructor(config: ApolloConfig) {
    this.apiKey = config.apiKey
  }

  /**
   * Bulk enrich organizations by domain
   */
  async bulkEnrichOrganizations(domains: string[]): Promise<ApolloOrganization[]> {
    const response = await fetch(`${this.baseUrl}/organizations/bulk_enrich`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Api-Key': this.apiKey,
      },
      body: JSON.stringify({
        domains,
      }),
    })

    if (!response.ok) {
      throw new Error(`Apollo bulk enrich failed: ${response.statusText}`)
    }

    const data = await response.json()
    
    return (data.organizations || []).map((org: any) => ({
      id: org.id,
      name: org.name,
      website: org.domain,
      industry: org.industry,
      employeeCount: org.employee_count,
      estimatedRevenue: org.estimated_revenue,
      city: org.city,
      state: org.state,
      country: org.country,
      linkedinUrl: org.linkedin_url,
    }))
  }

  /**
   * Search for people/contacts with filters
   */
  async searchPeople(params: ApolloSearchParams): Promise<ApolloContact[]> {
    const response = await fetch(`${this.baseUrl}/people/search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Api-Key': this.apiKey,
      },
      body: JSON.stringify({
        api_key: this.apiKey,
        ...params,
        page: 1,
        perPage: 50,
      }),
    })

    if (!response.ok) {
      throw new Error(`Apollo people search failed: ${response.statusText}`)
    }

    const data = await response.json()
    
    return (data.people || []).map((person: any) => ({
      id: person.id,
      firstName: person.first_name,
      lastName: person.last_name,
      name: person.name,
      title: person.title,
      email: person.email,
      phoneNumber: person.phone_number,
      linkedinUrl: person.linkedin_url,
      organizationId: person.organization_id,
      organizationName: person.organization_name,
      seniority: person.seniority,
      department: person.department,
      verified: person.email_verified,
    }))
  }

  /**
   * Find contacts for a specific organization
   */
  async getOrganizationContacts(organizationId: string, titles?: string[]): Promise<ApolloContact[]> {
    return this.searchPeople({
      organizations: [organizationId],
      titles,
    })
  }

  /**
   * Get contact details by ID
   */
  async getContact(contactId: string): Promise<ApolloContact | null> {
    const response = await fetch(`${this.baseUrl}/people/${contactId}`, {
      method: 'GET',
      headers: {
        'X-Api-Key': this.apiKey,
      },
    })

    if (!response.ok) {
      return null
    }

    const person = await response.json()
    
    return {
      id: person.id,
      firstName: person.first_name,
      lastName: person.last_name,
      name: person.name,
      title: person.title,
      email: person.email,
      phoneNumber: person.phone_number,
      linkedinUrl: person.linkedin_url,
      organizationId: person.organization_id,
      organizationName: person.organization_name,
      seniority: person.seniority,
      department: person.department,
      verified: person.email_verified,
    }
  }

  /**
   * Enrich a single domain/organization
   */
  async enrichOrganization(domain: string): Promise<ApolloOrganization | null> {
    const results = await this.bulkEnrichOrganizations([domain])
    return results[0] || null
  }
}