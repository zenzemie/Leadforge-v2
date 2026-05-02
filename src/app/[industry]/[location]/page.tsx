import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import NicheLandingPage from '@/components/marketing/NicheLandingPage'
import RealEstateNichePage from '@/components/marketing/RealEstateNichePage'
import { SEO_INDUSTRIES, SEO_LOCATIONS } from '@/lib/seo/niche-pages'
import { generateKeywords, buildCanonicalUrl } from '@/lib/seo/schema'

interface PageProps {
  params: Promise<{
    industry: string
    location: string
  }>
}

// Premium Real Estate cities with enhanced content
const PREMIUM_REAL_ESTATE_CITIES = ['miami', 'new-york', 'los-angeles']

// Generate static params for all industry + location combinations
export async function generateStaticParams() {
  const params: Array<{ industry: string; location: string }> = []
  
  for (const industry of Object.keys(SEO_INDUSTRIES)) {
    for (const location of Object.keys(SEO_LOCATIONS)) {
      params.push({ industry, location })
    }
  }
  
  return params
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { industry: industrySlug, location: locationSlug } = await params
  
  const industry = SEO_INDUSTRIES[industrySlug as keyof typeof SEO_INDUSTRIES]
  const location = SEO_LOCATIONS[locationSlug as keyof typeof SEO_LOCATIONS]
  
  if (!industry || !location) {
    return {
      title: 'Page Not Found | LeadForge AI',
    }
  }
  
  const title = `${industry.name} AI Sales Automation in ${location.city}, ${location.state} | LeadForge AI`
  const description = `AI-powered sales automation for ${location.city}, ${location.state} ${industry.name.toLowerCase()}. ${industry.valueProps[0]} Transform your ${industry.name.toLowerCase()} business today.`
  const keywords = generateKeywords(industry.heroKeywords, industry.longTailKeywords)
  const canonical = buildCanonicalUrl(`/${industrySlug}/${locationSlug}`)
  
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website',
      siteName: 'LeadForge AI',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function IndustryLocationPage({ params }: PageProps) {
  const { industry: industrySlug, location: locationSlug } = await params
  
  // Validate params
  const industry = SEO_INDUSTRIES[industrySlug as keyof typeof SEO_INDUSTRIES]
  const location = SEO_LOCATIONS[locationSlug as keyof typeof SEO_LOCATIONS]
  
  if (!industry || !location) {
    notFound()
  }
  
  // Use premium Real Estate pages for Miami, NYC, LA
  if (industrySlug === 'real-estate' && PREMIUM_REAL_ESTATE_CITIES.includes(locationSlug)) {
    return (
      <RealEstateNichePage locationSlug={locationSlug} />
    )
  }
  
  // Default landing page for all other combinations
  return (
    <NicheLandingPage 
      industrySlug={industrySlug} 
      locationSlug={locationSlug} 
    />
  )
}
