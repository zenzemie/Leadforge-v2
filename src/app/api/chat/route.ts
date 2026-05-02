/**
 * LeadForge AI - Chat API Endpoint (SECURITY HARDENED)
 * POST /api/chat - Process conversation message
 * 
 * Security Features:
 * - Bearer token authentication required
 * - User-specific conversation isolation
 * - Input sanitization
 * - Rate limiting
 * - Audit logging
 */
import { NextRequest, NextResponse } from 'next/server';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { processMessage, createConversationContext, getConversationSummary } from '@/lib/conversation-engine';
import { sanitizeInput, validateRequired, isValidJsonObject, checkRateLimit, auditLog, errorResponse } from '@/lib/security';

// In-memory store for conversation contexts (use Redis/DB in production)
// IMPORTANT: This should be replaced with Supabase storage for production
const conversationStore = new Map<string, any>();

/**
 * Get Supabase client for authenticated operations
 */
function getSupabaseClient(token: string): SupabaseClient {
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
    
    const supabase = getSupabaseClient(token);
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

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  
  try {
    // ======================================================================
    // 1. AUTHENTICATION (REQUIRED)
    // ======================================================================
    const { userId, error: authError } = await authenticateRequest(request);
    
    if (authError || !userId) {
      return errorResponse(authError || 'Unauthorized', 401);
    }
    
    // ======================================================================
    // 2. RATE LIMITING (100 requests per minute per user)
    // ======================================================================
    const { allowed, remaining, resetAt } = checkRateLimit(
      `chat:${userId}`,
      100,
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
    
    if (!isValidJsonObject(body)) {
      return errorResponse('Invalid request body', 400);
    }
    
    const { message, sessionId, context: providedContext } = body;
    
    // Validate message is present and is a string
    if (!message || typeof message !== 'string') {
      return errorResponse('Message is required and must be a string', 400);
    }
    
    // Sanitize message to prevent XSS
    const sanitizedMessage = sanitizeInput(message);
    
    if (sanitizedMessage.length === 0) {
      return errorResponse('Message cannot be empty after sanitization', 400);
    }
    
    if (sanitizedMessage.length > 5000) {
      return errorResponse('Message too long (max 5000 characters)', 400);
    }
    
    // ======================================================================
    // 4. GET OR CREATE CONVERSATION CONTEXT (USER-ISOLATED)
    // ======================================================================
    // If sessionId provided, verify it belongs to this user
    let effectiveSessionId = sessionId;
    
    if (sessionId) {
      // Verify session belongs to user
      const existingContext = conversationStore.get(sessionId);
      if (existingContext && existingContext.userId !== userId) {
        return errorResponse('Session not found', 404);
      }
    }
    
    // Get or create context with user isolation
    let context = providedContext || conversationStore.get(effectiveSessionId) || createConversationContext();
    
    // Ensure context is always associated with this user
    if (!effectiveSessionId) {
      effectiveSessionId = `${userId}:${Date.now()}:${Math.random().toString(36).substr(2, 9)}`;
    }
    
    context.userId = userId; // Ensure user isolation
    
    // ======================================================================
    // 5. PROCESS MESSAGE
    // ======================================================================
    const { response, updatedContext, shouldEscalate } = await processMessage(context, sanitizedMessage);
    
    // Store updated context with user isolation
    conversationStore.set(effectiveSessionId, {
      ...updatedContext,
      userId, // Always tag with authenticated user
    });
    
    // ======================================================================
    // 6. ESCALATION HANDLING
    // ======================================================================
    if (shouldEscalate) {
      console.log('ESCALATION TRIGGERED:', getConversationSummary(updatedContext));
      
      // Log escalation for human follow-up
      await auditLog(
        'conversation_escalation',
        'conversation',
        effectiveSessionId,
        userId,
        {
          summary: getConversationSummary(updatedContext),
          qualified: updatedContext.lead?.qualified,
          industry: updatedContext.lead?.industry,
        }
      );
      
      // TODO: In production, send to CRM, Slack notification, etc.
    }
    
    // ======================================================================
    // 7. SUCCESS RESPONSE
    // ======================================================================
    return NextResponse.json({
      response,
      sessionId: effectiveSessionId,
      context: updatedContext,
      shouldEscalate,
      timestamp: new Date().toISOString(),
      rateLimit: { remaining },
    });
    
  } catch (error) {
    console.error('Chat API error:', error);
    
    // Log the error for debugging but return generic message
    await auditLog(
      'chat_error',
      'conversation',
      null,
      null,
      { error: error instanceof Error ? error.message : 'Unknown error' }
    );
    
    return errorResponse('Failed to process message', 500);
  }
}

// GET endpoint for conversation status
export async function GET(request: NextRequest) {
  try {
    // ======================================================================
    // 1. AUTHENTICATION (REQUIRED)
    // ======================================================================
    const { userId, error: authError } = await authenticateRequest(request);
    
    if (authError || !userId) {
      return errorResponse(authError || 'Unauthorized', 401);
    }
    
    // ======================================================================
    // 2. GET SESSION ID
    // ======================================================================
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');
    
    if (!sessionId) {
      return errorResponse('sessionId is required', 400);
    }
    
    // ======================================================================
    // 3. VERIFY SESSION OWNERSHIP
    // ======================================================================
    const context = conversationStore.get(sessionId);
    
    if (!context) {
      return NextResponse.json({ exists: false, context: null });
    }
    
    if (context.userId !== userId) {
      return errorResponse('Session not found', 404);
    }
    
    return NextResponse.json({
      exists: true,
      context,
      messageCount: context.messages?.length || 0,
      qualified: context.lead?.qualified,
      industry: context.lead?.industry,
    });
    
  } catch (error) {
    console.error('Chat GET error:', error);
    return errorResponse('Failed to get conversation', 500);
  }
}

// DELETE endpoint to clear conversation
export async function DELETE(request: NextRequest) {
  try {
    // ======================================================================
    // 1. AUTHENTICATION (REQUIRED)
    // ======================================================================
    const { userId, error: authError } = await authenticateRequest(request);
    
    if (authError || !userId) {
      return errorResponse(authError || 'Unauthorized', 401);
    }
    
    // ======================================================================
    // 2. GET SESSION ID
    // ======================================================================
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');
    
    if (!sessionId) {
      return errorResponse('sessionId is required', 400);
    }
    
    // ======================================================================
    // 3. VERIFY SESSION OWNERSHIP BEFORE DELETE
    // ======================================================================
    const context = conversationStore.get(sessionId);
    
    if (!context) {
      return NextResponse.json({ success: false, error: 'Session not found' });
    }
    
    if (context.userId !== userId) {
      return errorResponse('Session not found', 404);
    }
    
    // ======================================================================
    // 4. DELETE WITH AUDIT LOG
    // ======================================================================
    const deleted = conversationStore.delete(sessionId);
    
    await auditLog(
      'conversation_deleted',
      'conversation',
      sessionId,
      userId
    );
    
    return NextResponse.json({ success: deleted });
    
  } catch (error) {
    console.error('Chat DELETE error:', error);
    return errorResponse('Failed to delete conversation', 500);
  }
}
