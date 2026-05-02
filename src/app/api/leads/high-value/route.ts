import { NextResponse } from 'next/server';
import { LeadScoringService } from '@/lib/data';
import { Lead } from '@/types';

/**
 * GET /api/leads/high-value
 * Fetches high-value leads (score > 70) for dashboard alerts
 */
export async function GET() {
  try {
    // In a real implementation, we would query Supabase here
    // const { data: leads, error } = await supabase
    //   .from('leads')
    //   .select('*')
    //   .gt('score', 70)
    //   .order('score', { ascending: false })
    //   .limit(10);

    // Mock data for demonstration
    const mockHighValueLeads: Partial<Lead>[] = [
      {
        id: '1',
        name: 'Gourmet Kitchen',
        company: 'Gourmet Kitchen Group',
        industry: 'restaurant',
        score: 92,
        status: 'new',
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        name: 'Tech Solutions Inc',
        company: 'Tech Solutions Inc',
        industry: 'saas',
        score: 85,
        status: 'qualified',
        createdAt: new Date().toISOString(),
      }
    ];

    return NextResponse.json({ success: true, data: mockHighValueLeads });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}

/**
 * POST /api/leads/score
 * Manually trigger scoring for a lead
 */
export async function POST(request: Request) {
  try {
    const { lead, factors, websiteSnippet } = await request.json();
    
    if (!lead || !factors) {
      return NextResponse.json({ success: false, error: 'Missing lead or factors' }, { status: 400 });
    }

    const scoringService = new LeadScoringService();
    const result = await scoringService.scoreLead(lead, factors, websiteSnippet);

    // Update lead in Supabase (placeholder)
    // await supabase.from('leads').update({ score: result.finalScore, notes: result.qualitativeAnalysis }).eq('id', lead.id);

    return NextResponse.json({ success: true, data: result });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}
