/**
 * SEO Utilities for LeadForge AI
 * 
 * Provides schema markup, Open Graph, and technical SEO helpers.
 */

export interface SchemaMarkup {
  '@context': string
  '@type': string
  [key: string]: unknown
}

export interface MetaTags {
  title: string
  description: string
  keywords?: string
  ogImage?: string
  canonical?: string
  noIndex?: boolean
}

// Schema.org markup generators
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'LeadForge AI',
    url: 'https://leadforge.ai',
    logo: 'https://leadforge.ai/logo.png',
    description: 'AI-powered sales automation platform that finds, engages, and converts leads while you sleep.',
    sameAs: [
      'https://linkedin.com/company/leadforge-ai',
      'https://twitter.com/leadforgeai',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-800-LEAD-AI',
      contactType: 'sales',
      availableLanguage: 'English',
    },
  }
}

export function generateSoftwareAppSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'LeadForge AI',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: '997',
      highPrice: '4997',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '247',
    },
  }
}

export function generateLocalBusinessSchema(city: string, state: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `LeadForge AI - ${city}, ${state}`,
    description: `AI-powered sales automation for businesses in ${city}, ${state}.`,
    address: {
      '@type': 'PostalAddress',
      addressRegion: state,
      addressCountry: 'US',
    },
    areaServed: {
      '@type': 'City',
      name: city,
    },
  }
}

export function generateServiceSchema(industry: string, painPoint: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `AI Sales Automation for ${industry}`,
    description: painPoint,
    provider: {
      '@type': 'Organization',
      name: 'LeadForge AI',
    },
    serviceType: 'Sales Automation',
  }
}

export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

// Open Graph meta tags
export function generateOGTags(config: {
  title: string
  description: string
  url?: string
  image?: string
  type?: 'website' | 'article'
}) {
  return {
    title: config.title,
    description: config.description,
    ogTitle: config.title,
    ogDescription: config.description,
    ogUrl: config.url || 'https://leadforge.ai',
    ogImage: config.image || 'https://leadforge.ai/og-image.png',
    ogType: config.type || 'website',
    twitterCard: 'summary_large_image',
    twitterSite: '@leadforgeai',
  }
}

// Generate keywords string
export function generateKeywords(mainKeywords: readonly string[], longTail: readonly string[]): string {
  return [...mainKeywords, ...longTail].join(', ')
}

// Canonical URL builder
export function buildCanonicalUrl(path: string, baseUrl = 'https://leadforge.ai'): string {
  return `${baseUrl}${path}`
}

// Sitemap URL entry
export interface SitemapUrl {
  loc: string
  lastmod?: string
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
  priority?: 0.0 | 0.1 | 0.2 | 0.3 | 0.4 | 0.5 | 0.6 | 0.7 | 0.8 | 0.9 | 1.0
}

export function generateSitemapUrl(config: Omit<SitemapUrl, 'loc'> & { path: string }): SitemapUrl {
  return {
    loc: `https://leadforge.ai${config.path}`,
    lastmod: config.lastmod || new Date().toISOString().split('T')[0],
    changefreq: config.changefreq || 'weekly',
    priority: config.priority || 0.7,
  }
}
