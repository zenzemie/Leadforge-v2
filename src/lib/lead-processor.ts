import { Lead } from '@/types';
import { RESTAURANT_SEQUENCE } from './outreach-engine';
import { LeadScoringService, ScoringFactors } from './data/lead-scoring';

const scoringService = new LeadScoringService();

/**
 * Takes a raw lead and its discovery factors, scores it, and triggers outreach if qualified
 */
export async function scoreAndProcessLead(
  lead: Partial<Lead>,
  factors: ScoringFactors,
  websiteSnippet?: string
) {
  console.log(`Scoring lead: ${lead.name} (${lead.company})`);
  
  const scoringResult = await scoringService.scoreLead(lead, factors, websiteSnippet);
  
  const enrichedLead: Lead = {
    ...lead,
    score: scoringResult.finalScore,
    notes: scoringResult.qualitativeAnalysis,
    // Add other missing fields required by Lead type
    id: lead.id || crypto.randomUUID(),
    userId: lead.userId || 'system',
    status: (scoringResult.finalScore >= 70 ? 'qualified' : 'new') as any,
    tags: [...scoringResult.painPoints, scoringResult.tier],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  } as Lead;

  // Store in DB (placeholder)
  // await supabase.from('leads').upsert(enrichedLead);

  await processScoredLead(enrichedLead);
  
  return enrichedLead;
}

/**
 * Processes a newly scored lead and starts outreach if they meet the threshold
 */
export async function processScoredLead(lead: Lead) {
  const QUALIFICATION_THRESHOLD = 70;

  if (lead.score >= QUALIFICATION_THRESHOLD) {
    console.log(`Lead ${lead.name} from ${lead.company} qualified with score ${lead.score}.`);
    
    // Start the appropriate sequence based on industry
    const sequence = getSequenceForIndustry(lead.industry);
    
    if (sequence) {
      await triggerOutreachStep(lead, sequence.id, sequence.steps[0].id);
    }
  } else {
    console.log(`Lead ${lead.name} did not meet threshold (Score: ${lead.score}). Storing for future nurturing.`);
  }
}

function getSequenceForIndustry(industry: string) {
  // Map industry to sequence
  // For now, everyone gets the restaurant sequence or a generic one
  return RESTAURANT_SEQUENCE;
}

async function triggerOutreachStep(lead: Lead, sequenceId: string, stepId: string) {
  // In a real app, this might be a background job or a call to our own API
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  
  try {
    const response = await fetch(`${baseUrl}/api/automation/outreach`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.INTERNAL_API_KEY || '',
      },
      body: JSON.stringify({ lead, sequenceId, stepId }),
    });
    
    if (!response.ok) {
      throw new Error(`Failed to trigger outreach: ${response.statusText}`);
    }
  } catch (error) {
    console.error('Error triggering outreach:', error);
  }
}
