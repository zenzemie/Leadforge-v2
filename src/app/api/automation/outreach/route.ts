import { NextResponse } from 'next/server';
import { OutreachEngine, RESTAURANT_SEQUENCE } from '@/lib/outreach-engine';
import { Lead } from '@/types';

const outreachEngine = new OutreachEngine();

/**
 * Handle outreach sequence execution
 * POST /api/automation/outreach
 */
export async function POST(request: Request) {
  try {
    const { lead, stepId, sequenceId } = await request.json();
    
    if (!lead || !stepId) {
      return NextResponse.json({ error: 'Missing lead or stepId' }, { status: 400 });
    }

    // Find the step in the sequence
    const sequence = RESTAURANT_SEQUENCE; // For now, default to restaurant sequence
    const step = sequence.steps.find(s => s.id === stepId);

    if (!step) {
      return NextResponse.json({ error: 'Step not found' }, { status: 404 });
    }

    // Map types from index.ts to outreach-engine.ts LeadData if necessary
    const leadData = {
      id: lead.id,
      name: lead.name,
      company: lead.company,
      industry: lead.industry,
      title: lead.jobTitle || 'Business Owner',
      email: lead.email,
      phone: lead.phone,
      linkedinUrl: lead.linkedinUrl,
      // techStack, recentNews, painPoints would come from DB or enrichment phase
    };

    // Execute the step
    await outreachEngine.executeStep(leadData, step, sequenceId || sequence.id);

    return NextResponse.json({ 
      success: true, 
      message: `Executed ${step.channel} step for ${lead.name}` 
    });
  } catch (error: any) {
    console.error('Outreach error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

/**
 * Handle behavioral adaptation via webhooks
 * PATCH /api/automation/outreach
 */
export async function PATCH(request: Request) {
  try {
    const { leadId, event, content } = await request.json();
    
    if (!leadId || !event) {
      return NextResponse.json({ error: 'Missing leadId or event' }, { status: 400 });
    }

    await outreachEngine.adaptSequence(leadId, event, content);

    return NextResponse.json({ success: true, message: 'Sequence adapted' });
  } catch (error: any) {
    console.error('Adaptation error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
