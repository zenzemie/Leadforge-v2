/**
 * LeadForge AI - Programmatic SEO Engine
 * 
 * This module powers the generation of 100+ niche-specific landing pages
 * for dominating local AI sales searches.
 */

import { SEO_INDUSTRIES, SEO_LOCATIONS } from './niche-pages'

export { SEO_INDUSTRIES, SEO_LOCATIONS, generateNichePages, getTotalPageCount } from './niche-pages'
export type { NichePageConfig, IndustrySlug, LocationSlug } from './niche-pages'

export { 
  generateOrganizationSchema,
  generateSoftwareAppSchema,
  generateLocalBusinessSchema,
  generateServiceSchema,
  generateFAQSchema,
  generateOGTags,
  generateKeywords,
  buildCanonicalUrl,
  generateSitemapUrl,
} from './schema'
export type { SchemaMarkup, MetaTags, SitemapUrl } from './schema'

// Real Estate location-specific content
export { 
  miamiRealEstate, 
  nycRealEstate, 
  laRealEstate, 
  getRealEstateMarket, 
  realEstateFAQ 
} from './real-estate-content'
export type { RealEstateMarket } from './real-estate-content'

// Page generation stats
export const SEO_STATS = {
  totalIndustries: Object.keys(SEO_INDUSTRIES).length,
  totalLocations: Object.keys(SEO_LOCATIONS).length,
  get totalPages() {
    return this.totalIndustries * this.totalLocations
  },
} as const

// Primary target keywords for each industry (for content briefs)
export const TARGET_KEYWORDS = {
  ecommerce: [
    'ecommerce AI sales automation',
    'shopify sales automation agency',
    'abandoned cart recovery AI',
    'ecommerce chatbot conversion',
    'online store lead generation',
  ],
  real_estate: [
    'real estate AI lead generation',
    'real estate chatbot 24/7',
    'realtor AI assistant',
    'IDX chatbot lead capture',
    'real estate SMS automation',
  ],
  restaurants: [
    'restaurant AI reservations',
    'restaurant automation agency',
    'restaurant chatbot booking',
    'no-show prevention AI',
    'restaurant lead capture',
  ],
  local_business: [
    'local business AI automation',
    'small business chatbot',
    'local lead generation AI',
    'service business booking AI',
    'local business SMS marketing',
  ],
  saas: [
    'SaaS AI sales assistant',
    'B2B lead qualification automation',
    'SaaS chatbot free trial',
    'demo booking chatbot SaaS',
    'reduce SaaS churn AI',
  ],
} as const
