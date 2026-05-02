/**
 * Lead Storage API
 * Exports normalized leads to Supabase database
 */

import { supabase } from '../supabase/client'
import { NormalizedLead, ScoreBreakdown } from './index'

export interface StoredLead {
  id: string
  user_id: string
  name: string
  email: string | null
  phone: string | null
  company: string
  domain: string
  industry: string
  employee_count: number | null
  annual_revenue: number | null
  website: string | null
  location: string | null
  linkedin_url: string | null
  score: number
  status: 'new' | 'contacted' | 'qualified' | 'proposal' | 'negotiation' | 'won' | 'lost'
  source: 'google_places' | 'apollo' | 'linkedin' | 'builtwith' | 'semrush' | 'manual' | 'referral'
  tags: string[]
  notes: string | null
  last_contacted_at: string | null
  created_at: string
  updated_at: string
}

export interface LeadFilters {
  userId?: string
  status?: string
  industry?: string
  minScore?: number
  limit?: number
  offset?: number
}

/**
 * Convert NormalizedLead to database format
 */
function toDbFormat(lead: NormalizedLead, userId: string): Omit<StoredLead, 'id' | 'created_at' | 'updated_at'> {
  return {
    user_id: userId,
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    company: lead.company,
    domain: lead.domain,
    industry: lead.industry,
    employee_count: lead.employeeCount,
    annual_revenue: lead.annualRevenue,
    website: lead.website,
    location: lead.location?.address ? JSON.stringify(lead.location) : null,
    linkedin_url: lead.linkedinUrl,
    score: lead.score,
    status: 'new',
    source: lead.sources[0] as StoredLead['source'] || 'manual',
    tags: [],
    notes: lead.techIssues?.length > 0 ? JSON.stringify(lead.techIssues) : null,
    last_contacted_at: null,
  }
}

/**
 * Store a single lead in Supabase
 */
export async function storeLead(lead: NormalizedLead, userId: string): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    const dbLead = toDbFormat(lead, userId)
    
    const { data, error } = await supabase
      .from('leads')
      .insert(dbLead)
      .select('id')
      .single()

    if (error) {
      // Check for duplicate (domain + user)
      if (error.code === '23505') {
        // Update existing lead instead
        const { data: existing } = await supabase
          .from('leads')
          .select('id')
          .eq('domain', lead.domain)
          .eq('user_id', userId)
          .single()
        
        if (existing) {
          const { error: updateError } = await supabase
            .from('leads')
            .update({
              ...dbLead,
              updated_at: new Date().toISOString(),
            })
            .eq('id', existing.id)
          
          if (updateError) {
            return { success: false, error: updateError.message }
          }
          return { success: true, id: existing.id }
        }
      }
      return { success: false, error: error.message }
    }

    return { success: true, id: data.id }
  } catch (error) {
    return { success: false, error: String(error) }
  }
}

/**
 * Store multiple leads in Supabase (batch insert)
 */
export async function storeLeadsBatch(
  leads: NormalizedLead[], 
  userId: string
): Promise<{ success: boolean; stored: number; failed: number; errors: string[] }> {
  let stored = 0
  let failed = 0
  const errors: string[] = []

  for (const lead of leads) {
    const result = await storeLead(lead, userId)
    if (result.success) {
      stored++
    } else {
      failed++
      errors.push(`${lead.domain}: ${result.error}`)
    }
  }

  return { success: failed === 0, stored, failed, errors }
}

/**
 * Get leads with filters
 */
export async function getLeads(filters: LeadFilters): Promise<StoredLead[]> {
  let query = supabase.from('leads').select('*')

  if (filters.userId) {
    query = query.eq('user_id', filters.userId)
  }
  if (filters.status) {
    query = query.eq('status', filters.status)
  }
  if (filters.industry) {
    query = query.eq('industry', filters.industry)
  }
  if (filters.minScore !== undefined) {
    query = query.gte('score', filters.minScore)
  }

  query = query
    .order('score', { ascending: false })
    .range(filters.offset || 0, (filters.offset || 0) + (filters.limit || 50) - 1)

  const { data, error } = await query

  if (error) {
    throw new Error(`Failed to fetch leads: ${error.message}`)
  }

  return data || []
}

/**
 * Get single lead by ID
 */
export async function getLeadById(leadId: string): Promise<StoredLead | null> {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .eq('id', leadId)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null // Not found
    throw new Error(`Failed to fetch lead: ${error.message}`)
  }

  return data
}

/**
 * Get leads by domain
 */
export async function getLeadByDomain(domain: string, userId: string): Promise<StoredLead | null> {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .eq('domain', domain)
    .eq('user_id', userId)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw new Error(`Failed to fetch lead: ${error.message}`)
  }

  return data
}

/**
 * Update lead status
 */
export async function updateLeadStatus(
  leadId: string,
  status: StoredLead['status']
): Promise<{ success: boolean; error?: string }> {
  const { error } = await supabase
    .from('leads')
    .update({
      status,
      updated_at: new Date().toISOString(),
    })
    .eq('id', leadId)

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true }
}

/**
 * Update lead score after re-scoring
 */
export async function updateLeadScore(
  leadId: string,
  score: number,
  scoreBreakdown?: ScoreBreakdown
): Promise<{ success: boolean; error?: string }> {
  const updates: Record<string, any> = {
    score,
    updated_at: new Date().toISOString(),
  }

  if (scoreBreakdown) {
    updates.notes = JSON.stringify(scoreBreakdown)
  }

  const { error } = await supabase
    .from('leads')
    .update(updates)
    .eq('id', leadId)

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true }
}

/**
 * Delete a lead
 */
export async function deleteLead(leadId: string): Promise<{ success: boolean; error?: string }> {
  const { error } = await supabase
    .from('leads')
    .delete()
    .eq('id', leadId)

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true }
}

/**
 * Add tag to lead
 */
export async function addLeadTag(leadId: string, tag: string): Promise<{ success: boolean; error?: string }> {
  const { data: lead } = await supabase
    .from('leads')
    .select('tags')
    .eq('id', leadId)
    .single()

  if (!lead) {
    return { success: false, error: 'Lead not found' }
  }

  const tags = lead.tags || []
  if (!tags.includes(tag)) {
    tags.push(tag)
  }

  const { error } = await supabase
    .from('leads')
    .update({ tags, updated_at: new Date().toISOString() })
    .eq('id', leadId)

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true }
}

/**
 * Get lead statistics for a user
 */
export async function getLeadStats(userId: string): Promise<{
  total: number
  byStatus: Record<string, number>
  byIndustry: Record<string, number>
  averageScore: number
  highPriority: number
}> {
  const { data: leads } = await supabase
    .from('leads')
    .select('status, industry, score')
    .eq('user_id', userId)

  if (!leads || leads.length === 0) {
    return {
      total: 0,
      byStatus: {},
      byIndustry: {},
      averageScore: 0,
      highPriority: 0,
    }
  }

  const byStatus: Record<string, number> = {}
  const byIndustry: Record<string, number> = {}
  let totalScore = 0
  let highPriority = 0

  for (const lead of leads) {
    byStatus[lead.status] = (byStatus[lead.status] || 0) + 1
    byIndustry[lead.industry] = (byIndustry[lead.industry] || 0) + 1
    totalScore += lead.score
    
    if (lead.score >= 70) {
      highPriority++
    }
  }

  return {
    total: leads.length,
    byStatus,
    byIndustry,
    averageScore: Math.round(totalScore / leads.length),
    highPriority,
  }
}