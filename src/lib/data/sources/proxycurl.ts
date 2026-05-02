/**
 * Proxycurl (LinkedIn) API Integration
 * Primary Purpose: Professional profile enrichment and behavioral signals
 */

export interface ProxycurlConfig {
  apiKey: string
  baseUrl?: string
}

export interface ProxycurlProfile {
  firstName?: string
  lastName?: string
  name?: string
  headline?: string
  occupation?: string
  location?: string
  email?: string
  phoneNumber?: string
  linkedinUrl?: string
  profilePictureUrl?: string
  experience?: Array<{
    title: string
    company: string
    startDate?: string
    endDate?: string
    description?: string
  }>
  education?: Array<{
    school: string
    degree?: string
    field?: string
    startDate?: string
    endDate?: string
  }>
  skills?: string[]
  connections?: number
  companyId?: string
}

export interface ProxycurlCompany {
  name: string
  linkedinUrl?: string
  website?: string
  industry?: string
  size?: string
  employeeCount?: number
  employeeCountRange?: string
  headquarters?: string
  description?: string
  founded?: number
  specialities?: string[]
}

export class ProxycurlClient {
  private apiKey: string
  private baseUrl = 'https://nubela.co/proxycurl/api/v2/linkedin'

  constructor(config: ProxycurlConfig) {
    this.apiKey = config.apiKey
  }

  /**
   * Fetch detailed LinkedIn profile
   */
  async getProfile(profileUrl: string): Promise<ProxycurlProfile | null> {
    const facets = ['experience', 'education', 'skills'].join(',');
    const url = `${this.baseUrl}?url=${encodeURIComponent(profileUrl)}&personal_email=optional&personal_phone_number=optional&facets=${facets}`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
      },
    })

    if (!response.ok) {
      console.error(`Proxycurl profile fetch failed: ${response.statusText}`)
      return null
    }

    const data = await response.json()
    
    return {
      firstName: data.first_name,
      lastName: data.last_name,
      name: data.name,
      headline: data.headline,
      occupation: data.occupation,
      location: data.location,
      email: data.email,
      phoneNumber: data.phone_number,
      linkedinUrl: data.url,
      profilePictureUrl: data.profile_picture_url,
      experience: data.experience?.map((exp: any) => ({
        title: exp.title,
        company: exp.company,
        startDate: exp.start_date,
        endDate: exp.end_date,
        description: exp.description,
      })),
      education: data.education?.map((edu: any) => ({
        school: edu.school,
        degree: edu.degree,
        field: edu.field,
        startDate: edu.start_date,
        endDate: edu.end_date,
      })),
      skills: data.skills,
      connections: data.connections,
      companyId: data.company_id,
    }
  }

  /**
   * Fetch LinkedIn company profile
   */
  async getCompany(companyUrl: string): Promise<ProxycurlCompany | null> {
    const url = `${this.baseUrl}/company?url=${encodeURIComponent(companyUrl)}&categories=true&founded=true`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
      },
    })

    if (!response.ok) {
      console.error(`Proxycurl company fetch failed: ${response.statusText}`)
      return null
    }

    const data = await response.json()
    
    return {
      name: data.name,
      linkedinUrl: data.url,
      website: data.website,
      industry: data.industry,
      size: data.size,
      employeeCount: data.employee_count,
      employeeCountRange: data.employee_count_range,
      headquarters: data.headquarters_location,
      description: data.description,
      founded: data.founded,
      specialities: data.specialities,
    }
  }

  /**
   * Get company employee list
   */
  async getCompanyEmployees(companyUrl: string, maxResults = 10): Promise<ProxycurlProfile[]> {
    const url = `${this.baseUrl}/company/employees?url=${encodeURIComponent(companyUrl)}&max_results=${maxResults}`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
      },
    })

    if (!response.ok) {
      return []
    }

    const data = await response.json()
    
    return (data.employees || []).map((emp: any) => ({
      firstName: emp.first_name,
      lastName: emp.last_name,
      name: emp.name,
      headline: emp.headline,
      occupation: emp.occupation,
      linkedinUrl: emp.url,
      profilePictureUrl: emp.profile_picture_url,
    }))
  }

  /**
   * Extract LinkedIn profile URL from any URL format
   */
  normalizeLinkedInUrl(url: string): string {
    // Handle various LinkedIn URL formats
    if (url.includes('linkedin.com/in/')) {
      const match = url.match(/linkedin\.com\/in\/([^/?]+)/)
      if (match) {
        return `https://www.linkedin.com/in/${match[1]}`
      }
    }
    return url
  }
}