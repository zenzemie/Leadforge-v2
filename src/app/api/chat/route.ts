/**
 * LeadForge AI - Chat API Endpoint
 * POST /api/chat - Process conversation message
 */

import { NextRequest, NextResponse } from 'next/server';
import { processMessage, createConversationContext, getConversationSummary } from '@/lib/conversation-engine';

// In-memory store for conversation contexts (use Redis/DB in production)
const conversationStore = new Map<string, ReturnType<typeof createConversationContext>>();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, sessionId, context: providedContext } = body;
    
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required and must be a string' },
        { status: 400 }
      );
    }
    
    // Get or create conversation context
    let context = providedContext || conversationStore.get(sessionId) || createConversationContext();
    
    // Process the message
    const { response, updatedContext, shouldEscalate } = await processMessage(context, message);
    
    // Store updated context
    if (sessionId) {
      conversationStore.set(sessionId, updatedContext);
    }
    
    // If escalation triggered, log for human follow-up
    if (shouldEscalate) {
      console.log('ESCALATION TRIGGERED:', getConversationSummary(updatedContext));
      // In production: Send to CRM, Slack notification, etc.
    }
    
    return NextResponse.json({
      response,
      sessionId,
      context: updatedContext,
      shouldEscalate,
      timestamp: new Date().toISOString(),
    });
    
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Failed to process message', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

// GET endpoint for conversation status
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get('sessionId');
  
  if (!sessionId) {
    return NextResponse.json({ error: 'sessionId is required' }, { status: 400 });
  }
  
  const context = conversationStore.get(sessionId);
  if (!context) {
    return NextResponse.json({ exists: false, context: null });
  }
  
  return NextResponse.json({
    exists: true,
    context,
    messageCount: context.messages.length,
    qualified: context.lead.qualified,
    industry: context.lead.industry,
  });
}

// DELETE endpoint to clear conversation
export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get('sessionId');
  
  if (!sessionId) {
    return NextResponse.json({ error: 'sessionId is required' }, { status: 400 });
  }
  
  const deleted = conversationStore.delete(sessionId);
  
  return NextResponse.json({ success: deleted });
}