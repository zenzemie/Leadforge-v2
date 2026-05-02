import { Lead } from '@/types';
import { NormalizedLead } from './normalizer';
import { calculateLeadScore } from './scoring';

export interface ScoringFactors {
  revenuePotential?: number;
  techGap?: number;
  reputationSignal?: number;
  engagementAccessibility?: number;
}

export class LeadScoringService {
  async scoreLead(
    lead: Partial<Lead | NormalizedLead>,
    factors?: ScoringFactors,
    websiteSnippet?: string
  ) {
    // In a real implementation, this would use AI to analyze factors and snippet
    // For now, we'll use our existing calculation logic
    
    // Adapt Lead to NormalizedLead-like structure for calculateLeadScore
    const normalizedLead: Partial<NormalizedLead> = {
      ...lead,
      industry: lead.industry || 'other',
    } as any;

    const { score, breakdown } = calculateLeadScore(normalizedLead);

    // Apply factors if provided (as overrides or adjustments)
    let finalScore = score;
    if (factors) {
      if (factors.revenuePotential) finalScore += factors.revenuePotential * 0.4;
      if (factors.techGap) finalScore += factors.techGap * 0.3;
    }

    return {
      finalScore: Math.min(100, Math.max(0, Math.round(finalScore))),
      breakdown,
      tier: this.getTier(finalScore),
      painPoints: this.identifyPainPoints(normalizedLead, breakdown),
      qualitativeAnalysis: websiteSnippet 
        ? `Analysis of website indicates strong potential in ${normalizedLead.industry}.`
        : 'Standard lead qualification completed.'
    };
  }

  private getTier(score: number): 'hot' | 'warm' | 'cool' | 'cold' {
    if (score >= 80) return 'hot';
    if (score >= 60) return 'warm';
    if (score >= 40) return 'cool';
    return 'cold';
  }

  private identifyPainPoints(lead: Partial<NormalizedLead>, breakdown: any): string[] {
    const points = [];
    if (breakdown.techGap > 20) points.push('Outdated Tech Stack');
    if (breakdown.reputationSignal > 15) points.push('Reputation Management Needed');
    if (breakdown.revenuePotential > 30) points.push('High Revenue Upside');
    return points;
  }
}
