/**
 * Programmatic SEO Configuration for LeadForge AI
 * 
 * This module defines the niche markets, locations, and keywords
 * for generating 100+ hyper-targeted landing pages.
 */

// Primary industries with high product-market fit
export const SEO_INDUSTRIES = {
  ecommerce: {
    slug: 'ecommerce',
    name: 'E-commerce',
    heroKeywords: ['ecommerce AI sales', 'online store automation', 'shopify AI'],
    longTailKeywords: [
      'increase ecommerce sales with AI',
      'abandoned cart recovery automation',
      'ecommerce chatbot for higher conversions',
      'AI sales funnel for online stores',
      'shopify sales automation agency',
    ],
    painPoints: [
      'Cart abandonment rates above 70%',
      'High customer acquisition costs',
      'Low repeat purchase rates',
      'No personalized follow-up automation',
    ],
    valueProps: [
      'Recover 15-30% more abandoned carts automatically',
      'Reduce CAC by 40% with intelligent targeting',
      'Increase LTV with AI-powered retention sequences',
    ],
    useCase: 'Convert Abandoned Carts with AI',
    heroStat: '30%',
    heroStatLabel: 'Cart Recovery Rate',
  },
  real_estate: {
    slug: 'real-estate',
    name: 'Real Estate',
    heroKeywords: ['real estate AI lead generation', 'real estate chatbot', 'IDX chatbot'],
    longTailKeywords: [
      'real estate lead nurture automation',
      'AI concierge for real estate websites',
      'real estate lead qualification AI',
      'chatbot for realtors 24/7 lead capture',
      'real estate SMS automation',
    ],
    painPoints: [
      'Slow response time losing leads to competitors',
      'Qualifying leads takes too much manual effort',
      'Poor follow-up consistency',
      'Unqualified leads wasting agent time',
    ],
    valueProps: [
      'Respond to leads in seconds, not hours',
      'Qualify leads automatically 24/7',
      '85% of leads never reached by human agents',
    ],
    useCase: 'Capture and Nurture Leads 24/7',
    heroStat: '85%',
    heroStatLabel: 'Leads Never Contacted',
  },
  restaurants: {
    slug: 'restaurants',
    name: 'Restaurants',
    heroKeywords: ['restaurant AI reservations', 'restaurant automation', 'restaurant chatbot'],
    longTailKeywords: [
      'restaurant no-show prevention AI',
      'restaurant table management automation',
      'restaurant booking chatbot',
      'food order automation for restaurants',
      'restaurant customer retention AI',
    ],
    painPoints: [
      'No-shows costing thousands monthly',
      'Staff overwhelmed with reservation calls',
      'No effective repeat customer automation',
      'Limited visibility into customer behavior',
    ],
    valueProps: [
      'Reduce no-shows by 65% with psychological reminders',
      'Automate 80% of reservation management',
      'Increase repeat visits by 40%',
    ],
    useCase: 'Increase Table Turnover by 30%',
    heroStat: '30%',
    heroStatLabel: 'More Tables Per Night',
  },
  local_business: {
    slug: 'local-business',
    name: 'Local Businesses',
    heroKeywords: ['local business AI automation', 'small business chatbot', 'local lead generation AI'],
    longTailKeywords: [
      'AI for local service businesses',
      'local business appointment automation',
      'small business call answering AI',
      'local business SMS marketing automation',
      'service business AI booking assistant',
    ],
    painPoints: [
      'Missing calls and leads while busy',
      'No time for effective follow-up',
      'Difficulty competing with larger businesses',
      'Manual scheduling causing errors',
    ],
    valueProps: [
      'Never miss another lead or call',
      'Automated booking that syncs to your calendar',
      'Professional AI voice answering 24/7',
    ],
    useCase: 'AI Assistant That Never Sleeps',
    heroStat: '24/7',
    heroStatLabel: 'Always-On Lead Capture',
  },
  saas: {
    slug: 'saas',
    name: 'SaaS Companies',
    heroKeywords: ['SaaS AI sales assistant', 'B2B SaaS lead generation', 'SaaS chatbot for conversions'],
    longTailKeywords: [
      'AI chatbot for SaaS free trial conversion',
      'B2B lead qualification automation',
      'SaaS demo booking chatbot',
      'reduce SaaS churn with AI',
      'AI for SaaS customer onboarding',
    ],
    painPoints: [
      'Low trial-to-paid conversion rates',
      'Sales team overwhelmed with unqualified leads',
      'High customer churn',
      'Slow onboarding causing early cancellations',
    ],
    valueProps: [
      'Increase trial conversions by 50%',
      'Only talk to leads that are sales-ready',
      'Reduce early churn with proactive outreach',
    ],
    useCase: 'Convert More Trials to Paying Customers',
    heroStat: '50%',
    heroStatLabel: 'More Trial Conversions',
  },
} as const

// High-value US locations for local SEO
export const SEO_LOCATIONS = {
  // Major Metro Areas
  'new-york': { city: 'New York', state: 'NY', zip: '10001', metro: 'New York City', population: '8.3M' },
  'los-angeles': { city: 'Los Angeles', state: 'CA', zip: '90001', metro: 'Los Angeles', population: '4M' },
  'chicago': { city: 'Chicago', state: 'IL', zip: '60601', metro: 'Chicago', population: '2.7M' },
  'houston': { city: 'Houston', state: 'TX', zip: '77001', metro: 'Houston', population: '2.3M' },
  'phoenix': { city: 'Phoenix', state: 'AZ', zip: '85001', metro: 'Phoenix', population: '1.6M' },
  'philadelphia': { city: 'Philadelphia', state: 'PA', zip: '19101', metro: 'Philadelphia', population: '1.6M' },
  'san-antonio': { city: 'San Antonio', state: 'TX', zip: '78201', metro: 'San Antonio', population: '1.5M' },
  'san-diego': { city: 'San Diego', state: 'CA', zip: '92101', metro: 'San Diego', population: '1.4M' },
  'dallas': { city: 'Dallas', state: 'TX', zip: '75201', metro: 'Dallas-Fort Worth', population: '1.3M' },
  'austin': { city: 'Austin', state: 'TX', zip: '78701', metro: 'Austin', population: '950K' },
  'jacksonville': { city: 'Jacksonville', state: 'FL', zip: '32201', metro: 'Jacksonville', population: '950K' },
  'san-francisco': { city: 'San Francisco', state: 'CA', zip: '94102', metro: 'San Francisco Bay', population: '870K' },
  'columbus': { city: 'Columbus', state: 'OH', zip: '43201', metro: 'Columbus', population: '870K' },
  'indianapolis': { city: 'Indianapolis', state: 'IN', zip: '46201', metro: 'Indianapolis', population: '860K' },
  'fort-worth': { city: 'Fort Worth', state: 'TX', zip: '76101', metro: 'Dallas-Fort Worth', population: '850K' },
  'charlotte': { city: 'Charlotte', state: 'NC', zip: '28201', metro: 'Charlotte', population: '870K' },
  'seattle': { city: 'Seattle', state: 'WA', zip: '98101', metro: 'Seattle', population: '750K' },
  'denver': { city: 'Denver', state: 'CO', zip: '80201', metro: 'Denver', population: '720K' },
  'boston': { city: 'Boston', state: 'MA', zip: '02101', metro: 'Boston', population: '680K' },
  'nashville': { city: 'Nashville', state: 'TN', zip: '37201', metro: 'Nashville', population: '670K' },
  'miami': { city: 'Miami', state: 'FL', zip: '33101', metro: 'Miami', population: '450K' },
  'atlanta': { city: 'Atlanta', state: 'GA', zip: '30301', metro: 'Atlanta', population: '500K' },
  'las-vegas': { city: 'Las Vegas', state: 'NV', zip: '89101', metro: 'Las Vegas', population: '650K' },
  'portland': { city: 'Portland', state: 'OR', zip: '97201', metro: 'Portland', population: '650K' },
  'miami': { city: 'Miami', state: 'FL', zip: '33101', metro: 'Miami', population: '450K' },
} as const

// Generate all page combinations
export type IndustrySlug = keyof typeof SEO_INDUSTRIES
export type LocationSlug = keyof typeof SEO_LOCATIONS

export interface NichePageConfig {
  industry: typeof SEO_INDUSTRIES[IndustrySlug]
  location: typeof SEO_LOCATIONS[LocationSlug]
  slug: string
  url: string
  title: string
  description: string
}

export function generateNichePages(): NichePageConfig[] {
  const pages: NichePageConfig[] = []
  
  for (const [industryKey, industry] of Object.entries(SEO_INDUSTRIES)) {
    for (const [locationKey, location] of Object.entries(SEO_LOCATIONS)) {
      const slug = `${industry.slug}-${locationKey}`
      const url = `/${industry.slug}/${locationKey}`
      
      const title = `${industry.name} AI Sales Automation in ${location.city}, ${location.state} | LeadForge AI`
      const description = `AI-powered sales automation for ${location.city}, ${location.state} ${industry.name.toLowerCase()}. ${industry.valueProps[0]} Transform your ${industry.name.toLowerCase()} with cutting-edge AI. Book a free demo today.`
      
      pages.push({
        industry,
        location,
        slug,
        url,
        title,
        description,
      })
    }
  }
  
  return pages
}

// Get total page count
export function getTotalPageCount(): number {
  return Object.keys(SEO_INDUSTRIES).length * Object.keys(SEO_LOCATIONS).length
}

// Industry-specific schema markup
export function getIndustrySchema(industry: IndustrySlug) {
  const schemas: Record<IndustrySlug, object> = {
    ecommerce: {
      '@type': 'SoftwareApplication',
      name: 'LeadForge AI for E-commerce',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      offers: {
        '@type': 'Offer',
        price: '997',
        priceCurrency: 'USD',
      },
    },
    real_estate: {
      '@type': 'RealEstateAgent',
      name: 'LeadForge AI for Real Estate',
      description: 'AI-powered lead capture and nurture system for real estate professionals',
    },
    restaurants: {
      '@type': 'Restaurant',
      name: 'LeadForge AI for Restaurants',
      description: 'AI automation for restaurant reservations and customer engagement',
    },
    local_business: {
      '@type': 'LocalBusiness',
      name: 'LeadForge AI for Local Businesses',
      description: 'AI assistant for local service businesses',
    },
    saas: {
      '@type': 'SoftwareApplication',
      name: 'LeadForge AI for SaaS',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
    },
  }
  
  return schemas[industry]
}
