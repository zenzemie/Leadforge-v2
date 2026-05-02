/**
 * Lead Scoring Algorithm
 * Calculates lead scores based on revenue potential, tech gaps, reputation, and accessibility
 */

import { NormalizedLead, ScoreBreakdown } from './normalizer'

export interface ScoringConfig {
  weights: {
    revenuePotential: number
    techGap: number
    reputationSignal: number
    engagementAccessibility: number
  }
}

const DEFAULT_CONFIG: ScoringConfig = {
  weights: {
    revenuePotential: 0.40,
    techGap: 0.30,
    reputationSignal: 0.20,
    engagementAccessibility: 0.10,
  },
}

/**
 * Get weights based on industry for V2 scoring optimization
 */
function getWeightsForIndustry(industry: string): ScoringConfig['weights'] {
  const base = { ...DEFAULT_CONFIG.weights }
  
  const normalizedIndustry = industry.toLowerCase()
  
  if (normalizedIndustry.includes('restaurant') || normalizedIndustry.includes('food')) {
    // Restaurants: Reputation is everything (40%)
    return {
      ...base,
      reputationSignal: 0.40,
      revenuePotential: 0.30,
      techGap: 0.20,
      engagementAccessibility: 0.10,
    }
  }
  
  if (normalizedIndustry.includes('ecommerce') || normalizedIndustry.includes('shop') || normalizedIndustry.includes('retail')) {
    // E-commerce: Tech Gap is the main pain (50%)
    return {
      ...base,
      techGap: 0.50,
      revenuePotential: 0.20,
      reputationSignal: 0.20,
      engagementAccessibility: 0.10,
    }
  }
  
  if (normalizedIndustry.includes('real estate') || normalizedIndustry.includes('property')) {
    // Real Estate: Ad Spend/Lead Gen is lifeblood (50%)
    return {
      ...base,
      revenuePotential: 0.50,
      techGap: 0.20,
      reputationSignal: 0.20,
      engagementAccessibility: 0.10,
    }
  }
  
  if (normalizedIndustry.includes('health') || normalizedIndustry.includes('medical')) {
    // Healthcare: Mobile/Booking (30% Tech Gap)
    return {
      ...base,
      techGap: 0.30,
      revenuePotential: 0.30,
      reputationSignal: 0.30,
      engagementAccessibility: 0.10,
    }
  }

  return base
}

/**
 * Calculate overall lead score (0-100)
 */
export function calculateLeadScore(lead: Partial<NormalizedLead>, config = DEFAULT_CONFIG): {
  score: number
  breakdown: ScoreBreakdown
} {
  const breakdown: ScoreBreakdown = {
    revenuePotential: 0,
    techGap: 0,
    reputationSignal: 0,
    engagementAccessibility: 0,
  }

  // Determine dynamic weights based on industry if available
  const activeWeights = lead.industry 
    ? getWeightsForIndustry(lead.industry)
    : config.weights

  // 1. Revenue Potential (40% max)
  breakdown.revenuePotential = calculateRevenuePotential(lead)
  
  // 2. Tech Gap (30% max)
  breakdown.techGap = calculateTechGap(lead)
  
  // 3. Reputation Signal (20% max)
  breakdown.reputationSignal = calculateReputationSignal(lead)
  
  // 4. Engagement Accessibility (10% max)
  breakdown.engagementAccessibility = calculateEngagementAccessibility(lead)

  // Calculate weighted total using dynamic weights
  const totalScore = Math.round(
    breakdown.revenuePotential * activeWeights.revenuePotential +
    breakdown.techGap * activeWeights.techGap +
    breakdown.reputationSignal * activeWeights.reputationSignal +
    breakdown.engagementAccessibility * activeWeights.engagementAccessibility
  )

  return {
    score: Math.min(100, Math.max(0, totalScore)),
    breakdown,
  }
}

/**
 * Revenue Potential Scoring (0-40 points)
 * Based on employee count and estimated ad spend
 */
function calculateRevenuePotential(lead: Partial<NormalizedLead>): number {
  let score = 0

  // Employee count scoring
  const employeeCount = lead.employeeCount || 0
  if (employeeCount > 100) {
    score += 20
  } else if (employeeCount > 50) {
    score += 15
  } else if (employeeCount > 20) {
    score += 10
  } else if (employeeCount > 10) {
    score += 5
  }

  // Ad spend scoring
  const adSpend = lead.adSpend || 0
  if (adSpend > 5000) {
    score += 20
  } else if (adSpend > 2000) {
    score += 15
  } else if (adSpend > 1000) {
    score += 10
  } else if (adSpend > 500) {
    score += 5
  }

  // Organic traffic scoring
  const traffic = lead.organicTraffic || 0
  if (traffic > 50000) {
    score += 10
  } else if (traffic > 20000) {
    score += 7
  } else if (traffic > 5000) {
    score += 5
  } else if (traffic > 1000) {
    score += 2
  }

  return Math.min(40, score)
}

/**
 * Tech Gap Scoring (0-30 points)
 * Based on outdated technology and missing modern tools
 */
function calculateTechGap(lead: Partial<NormalizedLead>): number {
  let score = 0

  // Outdated tech detection
  if (lead.hasOutdatedTech && lead.techIssues) {
    for (const issue of lead.techIssues) {
      if (issue.toLowerCase().includes('php')) {
        score += 10
      }
      if (issue.toLowerCase().includes('outdated')) {
        score += 5
      }
    }
  }

  // Missing conversion pixels (high value signal)
  const techStack = lead.techStack || []
  const hasFacebookPixel = techStack.some(t => 
    t.toLowerCase().includes('facebook') && t.toLowerCase().includes('pixel')
  )
  const hasGoogleTag = techStack.some(t => 
    t.toLowerCase().includes('google') && t.toLowerCase().includes('tag')
  )
  
  if (!hasFacebookPixel && !hasGoogleTag) {
    score += 8
  }

  // Mobile optimization missing
  if (!techStack.some(t => 
    t.toLowerCase().includes('mobile') || t.toLowerCase().includes('amp')
  )) {
    score += 5
  }

  // CRM missing (good for outreach)
  const hasCRM = techStack.some(t => 
    t.toLowerCase().includes('crm') || 
    t.toLowerCase().includes('hubspot') ||
    t.toLowerCase().includes('salesforce')
  )
  
  if (!hasCRM) {
    score += 7
  }

  return Math.min(30, score)
}

/**
 * Reputation Signal Scoring (0-20 points)
 * Based on Google ratings and review counts
 */
function calculateReputationSignal(lead: Partial<NormalizedLead>): number {
  let score = 0

  // Low rating (potential pain point)
  const rating = lead.googleRating
  if (rating !== null && rating !== undefined) {
    if (rating < 3.0) {
      score += 10
    } else if (rating < 4.0) {
      score += 5
    } else if (rating >= 4.5) {
      score += 2 // Established but may not need help
    }
  }

  // Low review count (less established)
  const reviewCount = lead.googleReviewCount || 0
  if (reviewCount < 20) {
    score += 10
  } else if (reviewCount < 50) {
    score += 5
  }

  return Math.min(20, score)
}

/**
 * Engagement Accessibility Scoring (0-10 points)
 * Based on ability to reach the lead
 */
function calculateEngagementAccessibility(lead: Partial<NormalizedLead>): number {
  let score = 0

  // Verified email found
  const contacts = lead.contacts || []
  const hasVerifiedEmail = contacts.some(c => c.email && c.verified)
  if (hasVerifiedEmail) {
    score += 5
  }

  // LinkedIn profile found
  if (lead.linkedinUrl || contacts.some(c => c.linkedinUrl)) {
    score += 3
  }

  // Phone number available
  if (lead.phone || contacts.some(c => c.phone)) {
    score += 2
  }

  return Math.min(10, score)
}

/**
 * Determine if lead should be automatically queued for outreach
 * Score > 70 indicates high-quality lead
 */
export function shouldAutoEnqueue(lead: NormalizedLead): boolean {
  return lead.score >= 70
}

/**
 * Get lead quality tier based on score
 */
export function getLeadTier(score: number): 'hot' | 'warm' | 'cool' | 'cold' {
  if (score >= 80) return 'hot'
  if (score >= 60) return 'warm'
  if (score >= 40) return 'cool'
  return 'cold'
}

/**
 * Get recommended action based on score and lead data
 */
export function getRecommendedAction(lead: NormalizedLead): string {
  const tier = getLeadTier(lead.score)
  
  switch (tier) {
    case 'hot':
      return 'Immediately queue for multi-channel outreach. Send SMS + LinkedIn + Email.'
    case 'warm':
      return 'Add to email nurture sequence with personalized messaging.'
    case 'cool':
      return 'Include in monthly newsletter cadence. Monitor for score increase.'
    case 'cold':
      return 'Archive for future re-engagement or seasonal campaigns.'
  }
}

/**
 * Score multiple leads and return sorted by priority
 */
export function scoreAndSortLeads(leads: Partial<NormalizedLead>[]): NormalizedLead[] {
  return leads
    .map(lead => {
      const { score, breakdown } = calculateLeadScore(lead)
      return {
        ...lead,
        score,
        scoreBreakdown: breakdown,
      } as NormalizedLead
    })
    .sort((a, b) => b.score - a.score)
}

/**
 * Get score summary statistics for a batch of leads
 */
export function getScoreStatistics(leads: NormalizedLead[]): {
  average: number
  hot: number
  warm: number
  cool: number
  cold: number
  autoEnqueueCount: number
} {
  const scores = leads.map(l => l.score)
  const average = scores.length > 0 
    ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
    : 0

  const tiers = leads.map(l => getLeadTier(l.score))
  
  return {
    average,
    hot: tiers.filter(t => t === 'hot').length,
    warm: tiers.filter(t => t === 'warm').length,
    cool: tiers.filter(t => t === 'cool').length,
    cold: tiers.filter(t => t === 'cold').length,
    autoEnqueueCount: leads.filter(l => shouldAutoEnqueue(l)).length,
  }
}