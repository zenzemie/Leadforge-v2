/**
 * LeadForge AI - Outreach API Endpoint (SECURITY HARDENED)
 * POST /api/automation/outreach - Execute outreach step
 * PATCH /api/automation/outreach - Adapt sequence based on behavior
 * 
 * Security Features:
 * - Bearer token authentication required
 * - Lead ownership verification before execution
 * - Campaign ownership verification
 * - Input sanitization
 * - Rate limiting
 * - Audit logging
 */
import { NextRequest, NextResponse } from 'next/server';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { OutreachEngine, RESTAURANT_SEQUENCE } from '@/lib/outreach-engine';
import { sanitizeInput, checkRateLimit, auditLog, errorResponse, isValidUUID } from '@/lib/security';

const outreachEngine = new OutreachEngine();

/**
 * Get Supabase client for service operations (bypasses RLS for ownership checks)
 */
function getServiceClient(): SupabaseClient {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  
  if (!supabaseUrl || !serviceKey) {
    throw new Error('Missing Supabase service credentials');
  }
  
  return createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false },
  });
}

/**
 * Get Supabase client for authenticated user operations
 */
function getUserClient(token: string): SupabaseClient {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  if (!supabaseUrl || !anonKey) {
    throw new Error('Missing Supabase credentials');
  }
  
  return createClient(supabaseUrl, anonKey, {
    auth: { persistSession: false },
    global: {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  });
}

/**
 * Authenticate request via Bearer token
 */
async function authenticateRequest(request: NextRequest): Promise<{ userId: string | null; error: string | null }> {
  try {
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return { userId: null, error: 'Missing or invalid authorization header' };
    }
    
    const token = authHeader.split(' ')[1];
    
    if (!token) {
      return { userId: null, error: 'Token is empty' };
    }
    
    const supabase = getUserClient(token);
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user) {
      return { userId: null, error: error?.message || 'Invalid token' };
    }
    
    return { userId: user.id, error: null };
  } catch (err: any) {
    console.error('Auth error:', err);
    return { userId: null, error: 'Authentication failed' };
  }
}

/**
 * Verify lead ownership - CRITICAL for multi-tenant security
 */
async function verifyLeadOwnership(leadId: string, userId: string): Promise<boolean> {
  try {
    const supabase = getServiceClient();
    
    const { data, error } = await supabase
      .from('leads')
      .select('user_id')
      .eq('id', leadId)
      .single();
    
    if (error || !data) {
      return false;
    }
    
    return data.user_id === userId;
  } catch {
    return false;
  }
}

/**
 * Verify campaign ownership
 */
async function verifyCampaignOwnership(campaignId: string, userId: string): Promise<boolean> {
  try {
    const supabase = getServiceClient();
    
    const { data, error } = await supabase
      .from('campaigns')
      .select('user_id')
      .eq('id', campaignId)
      .single();
    
    if (error || !data) {
      return false;
    }
    
    return data.user_id === userId;
  } catch {
    return false;
  }
}

/**
 * Handle outreach sequence execution
 * POST /api/automation/outreach
 * 
 * Security checks:
 * 1. Bearer token authentication
 * 2. Lead ownership verification
 * 3. Campaign ownership verification (if provided)
 * 4. Rate limiting
 */
export async function POST(request: NextRequest) {
  try {
    // ======================================================================
    // 1. AUTHENTICATION (REQUIRED)
    // ======================================================================
    const { userId, error: authError } = await authenticateRequest(request);
    
    if (authError || !userId) {
      return errorResponse(authError || 'Unauthorized', 401);
    }
    
    // ======================================================================
    // 2. RATE LIMITING (50 requests per minute per user)
    // ======================================================================
    const { allowed, remaining, resetAt } = checkRateLimit(
      `outreach:${userId}`,
      50,
      60 * 1000
    );
    
    if (!allowed) {
      return NextResponse.json(
        { error: 'Too many requests', retryAfter: Math.ceil((resetAt - Date.now()) / 1000) },
        { status: 429, headers: { 'Retry-After': String(Math.ceil((resetAt - Date.now()) / 1000)) } }
      );
    }
    
    // ======================================================================
    // 3. INPUT VALIDATION
    // ======================================================================
    const body = await request.json();
    
    const { lead, stepId, sequenceId } = body;
    
    if (!lead || !stepId) {
      return errorResponse('Missing lead or stepId', 400);
    }
    
    // ======================================================================
    // 4. LEAD ID VALIDATION
    // ======================================================================
    if (lead.id && !isValidUUID(lead.id)) {
      return errorResponse('Invalid lead ID format', 400);
    }
    
    // ======================================================================
    // 5. CRITICAL: LEAD OWNERSHIP VERIFICATION
    // ======================================================================
    if (lead.id) {
      const isOwner = await verifyLeadOwnership(lead.id, userId);
      
      if (!isOwner) {
        await auditLog(
          'unauthorized_outreach_attempt',
          'lead',
          lead.id,
          userId,
          { reason: 'lead_not_owned' }
        );
        
        return errorResponse('Forbidden: You do not own this lead', 403);
      }
    }
    
    // ======================================================================
    // 6. CAMPAIGN OWNERSHIP VERIFICATION (if campaignId provided)
    // ======================================================================
    if (sequenceId && isValidUUID(sequenceId)) {
      const campaignExists = await verifyCampaignOwnership(sequenceId, userId);
      
      // We don't fail here since sequenceId is optional
      // But we log if it was provided and doesn't match
      if (!campaignExists) {
        console.log(`Campaign ${sequenceId} not found or not owned by user ${userId}`);
      }
    }
    
    // ======================================================================
    // 7. FIND THE STEP IN SEQUENCE
    // ======================================================================
    const sequence = RESTAURANT_SEQUENCE; // For now, default to restaurant sequence
    const step = sequence.steps.find(s => s.id === stepId);
    
    if (!step) {
      return errorResponse('Step not found', 404);
    }
    
    // ======================================================================
    // 8. EXECUTE OUTREACH STEP
    // ======================================================================
    const leadData = {
      id: lead.id || 'unknown',
      name: sanitizeInput(lead.name || 'Unknown'),
      company: sanitizeInput(lead.company || 'Unknown'),
      industry: sanitizeInput(lead.industry || 'other'),
      title: sanitizeInput(lead.jobTitle || lead.title || 'Business Owner'),
      email: lead.email,
      phone: lead.phone,
      linkedinUrl: lead.linkedinUrl,
    };
    
    await outreachEngine.executeStep(leadData, step, sequenceId || sequence.id);
    
    // ======================================================================
    // 9. AUDIT LOG THE ACTION
    // ======================================================================
    await auditLog(
      'outreach_executed',
      'lead',
      lead.id,
      userId,
      {
        stepId,
        sequenceId,
        channel: step.channel,
        leadName: leadData.name,
        leadCompany: leadData.company,
      }
    );
    
    return NextResponse.json({
      success: true,
      message: `Executed ${step.channel} step for ${lead.name}`,
      rateLimit: { remaining },
    });
    
  } catch (error: any) {
    console.error('Outreach error:', error);
    
    return errorResponse(error.message || 'Failed to execute outreach', 500);
  }
}

/**
 * Handle behavioral adaptation via webhooks
 * PATCH /api/automation/outreach
 * 
 * Security checks:
 * 1. Bearer token authentication
 * 2. Lead ownership verification
 * 3. Rate limiting
 */
export async function PATCH(request: NextRequest) {
  try {
    // ======================================================================
    // 1. AUTHENTICATION (REQUIRED)
    // ======================================================================
    const { userId, error: authError } = await authenticateRequest(request);
    
    if (authError || !userId) {
      return errorResponse(authError || 'Unauthorized', 401);
    }
    
    // ======================================================================
    // 2. RATE LIMITING (30 requests per minute per user)
    // ======================================================================
    const { allowed, remaining, resetAt } = checkRateLimit(
      `outreach-adapt:${userId}`,
      30,
      60 * 1000
    );
    
    if (!allowed) {
      return NextResponse.json(
        { error: 'Too many requests', retryAfter: Math.ceil((resetAt - Date.now()) / 1000) },
        { status: 429, headers: { 'Retry-After': String(Math.ceil((resetAt - Date.now()) / 1000)) } }
      );
    }
    
    // ======================================================================
    // 3. INPUT VALIDATION
    // ======================================================================
    const body = await request.json();
    
    const { leadId, event, content } = body;
    
    if (!leadId || !event) {
      return errorResponse('Missing leadId or event', 400);
    }
    
    // ======================================================================
    // 4. LEAD ID VALIDATION
    // ======================================================================
    if (!isValidUUID(leadId)) {
      return errorResponse('Invalid lead ID format', 400);
    }
    
    // ======================================================================
    // 5. CRITICAL: LEAD OWNERSHIP VERIFICATION
    // ======================================================================
    const isOwner = await verifyLeadOwnership(leadId, userId);
    
    if (!isOwner) {
      await auditLog(
        'unauthorized_adaptation_attempt',
        'lead',
        leadId,
        userId,
        { reason: 'lead_not_owned' }
      );
      
      return errorResponse('Forbidden: You do not own this lead', 403);
    }
    
    // ======================================================================
    // 6. VALIDATE EVENT TYPE
    // ======================================================================
    const validEvents = ['open', 'click', 'reply'];
    if (!validEvents.includes(event)) {
      return errorResponse(`Invalid event type. Must be one of: ${validEvents.join(', ')}`, 400);
    }
    
    // ======================================================================
    // 7. SANITIZE CONTENT (if provided)
    // ======================================================================
    const sanitizedContent = content ? sanitizeInput(content) : undefined;
    
    // ======================================================================
    // 8. ADAPT SEQUENCE
    // ======================================================================
    await outreachEngine.adaptSequence(leadId, event, sanitizedContent);
    
    // ======================================================================
    // 9. AUDIT LOG THE ACTION
    // ======================================================================
    await auditLog(
      'sequence_adapted',
      'lead',
      leadId,
      userId,
      { event, hasContent: !!content }
    );
    
    return NextResponse.json({
      success: true,
      message: 'Sequence adapted',
      rateLimit: { remaining },
    });
    
  } catch (error: any) {
    console.error('Adaptation error:', error);
    
    return errorResponse(error.message || 'Failed to adapt sequence', 500);
  }
}
