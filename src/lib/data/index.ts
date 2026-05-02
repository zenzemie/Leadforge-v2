/**
 * Lead Data Library - Index
 * Multi-source data aggregation, normalization, and scoring for Lead Discovery Engine
 */

// Sources
export { GooglePlacesClient, extractDomainFromGooglePlaces } from './sources/google-places'
export type { GooglePlacesSearchResult, GooglePlaceDetails } from './sources/google-places'
export { ApolloClient } from './sources/apollo'
export type { ApolloOrganization, ApolloContact, ApolloSearchParams } from './sources/apollo'
export { ProxycurlClient } from './sources/proxycurl'
export type { ProxycurlProfile, ProxycurlCompany } from './sources/proxycurl'
export { BuiltWithClient } from './sources/builtwith'
export type { BuiltWithTechProfile, BuiltWithTechnology } from './sources/builtwith'
export { SEMrushClient, normalizeDomain } from './sources/semrush'
export type { SEMrushDomainReport } from './sources/semrush'

// Normalization
export type { 
  NormalizedLead, 
  NormalizedContact, 
  ScoreBreakdown,
} from './normalizer'
export { 
  normalizeCompanyName,
  normalizeEmail,
  normalizePhoneNumber,
  normalizeWebsiteDomain,
  normalizeIndustry,
  estimateCompanySize,
  mergeLeads,
  isSameCompany,
  validateLeadCompleteness,
  cleanTextField,
  mergeContactData
} from './normalizer'

// Scoring
export type { ScoringConfig } from './scoring'
export { 
  calculateLeadScore, 
  shouldAutoEnqueue, 
  getLeadTier, 
  getRecommendedAction,
  scoreAndSortLeads,
  getScoreStatistics,
} from './scoring'
export { LeadScoringService } from './lead-scoring'
export type { ScoringFactors } from './lead-scoring'

// Pipeline
export type { PipelineConfig, PipelineResult } from './pipeline'
export { LeadDiscoveryPipeline, createLeadDiscoveryPipeline, enrichSingleDomain } from './pipeline'

// Storage
export type { StoredLead, LeadFilters } from './storage'
export {
  storeLead,
  storeLeadsBatch,
  getLeads,
  getLeadById,
  getLeadByDomain,
  updateLeadStatus,
  updateLeadScore,
  deleteLead,
  addLeadTag,
  getLeadStats,
} from './storage'