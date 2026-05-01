/**
 * LeadForge AI - Sales Conversation Engine
 * Handles multi-turn conversations with intelligent routing
 */

import { createOpenAIClient, buildSystemPrompt, classifyMessage } from './openai-assistant';

// Conversation state machine
export type ConversationState = 
  | 'greeting'
  | 'qualifying'
  | 'presenting'
  | 'handling_objection'
  | 'demo_booking'
  | 'closing'
  | 'escalating';

export interface LeadProfile {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  industry?: string;
  painPoints: string[];
  budget?: string;
  timeline?: string;
  qualified: boolean;
}

export interface ConversationContext {
  state: ConversationState;
  lead: LeadProfile;
  lastIntent?: string;
  messages: Array<{
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
  }>;
  escalationReason?: string;
}

// Initialize a new conversation
export function createConversationContext(): ConversationContext {
  return {
    state: 'greeting',
    lead: {
      painPoints: [],
      qualified: false,
    },
    messages: [],
  };
}

// Process incoming message and return response
export async function processMessage(
  context: ConversationContext,
  userMessage: string
): Promise<{ response: string; updatedContext: ConversationContext; shouldEscalate: boolean }> {
  const client = createOpenAIClient();
  const intent = classifyMessage(userMessage);
  
  // Update context with new message
  context.messages.push({
    role: 'user',
    content: userMessage,
    timestamp: new Date(),
  });
  
  let response = '';
  let shouldEscalate = false;
  
  // State machine logic
  switch (context.state) {
    case 'greeting':
      response = await generateGreetingResponse(client, userMessage);
      context.state = 'qualifying';
      break;
      
    case 'qualifying':
      response = await generateQualifyingResponse(client, context, userMessage);
      // Check if we have enough info to move to presenting
      if (context.lead.industry && context.lead.painPoints.length > 0) {
        context.state = 'presenting';
      }
      break;
      
    case 'presenting':
      response = await generatePresentingResponse(client, context, userMessage);
      break;
      
    case 'handling_objection':
      response = await generateObjectionResponse(client, context, userMessage);
      break;
      
    case 'demo_booking':
      response = await generateBookingResponse(client, context, userMessage);
      break;
      
    case 'closing':
      response = await generateClosingResponse(client, context, userMessage);
      break;
      
    default:
      response = await generateFallbackResponse(client, context, userMessage);
  }
  
  // Store assistant response
  context.messages.push({
    role: 'assistant',
    content: response,
    timestamp: new Date(),
  });
  
  // Check for escalation triggers
  if (context.lead.budget === 'enterprise' || userMessage.toLowerCase().includes('enterprise')) {
    shouldEscalate = true;
    context.escalationReason = 'Enterprise budget detected';
  }
  
  return { response, updatedContext: context, shouldEscalate };
}

// Generate greeting response
async function generateGreetingResponse(client: any, message: string): Promise<string> {
  const greeting = message.toLowerCase().trim();
  
  if (greeting.match(/^(hi|hey|hello)/)) {
    return "Hi there! 👋 Welcome to LeadForge AI. I'm here to help businesses like yours automate their sales and grow revenue. What type of business are you running?";
  }
  if (greeting.includes('help')) {
    return "Happy to help! I can show you how businesses automate their sales процесс. Let me ask a few quick questions to tailor our conversation - what's your industry?";
  }
  
  return "Hello! I'm a sales AI assistant for LeadForge. We help businesses automate their sales process and increase revenue. What industry are you in?";
}

// Generate qualifying response
async function generateQualifyingResponse(
  client: any, 
  context: ConversationContext, 
  message: string
): Promise<string> {
  const lower = message.toLowerCase();
  
  // Extract industry
  const industries = ['restaurant', 'hotel', 'ecommerce', 'e-commerce', 'healthcare', 'real estate', 'saas', 'retail', 'service'];
  for (const ind of industries) {
    if (lower.includes(ind)) {
      context.lead.industry = ind;
      break;
    }
  }
  
  // Extract company name
  if (lower.includes('we\'re') || lower.includes('we are')) {
    const words = message.split(' ');
    // Simple extraction - in production use NLP
    context.lead.company = words.slice(words.findIndex(w => w === 'we\'re' || w === 'we') + 1).join(' ').split('.')[0];
  }
  
  // Extract pain points
  const painPointKeywords = [
    'lead', 'customer', 'sales', 'revenue', 'no-show', 'booking', 'abandoned',
    'follow-up', 'conversion', 'appointment', 'scheduling', 'staff', 'efficiency'
  ];
  for (const keyword of painPointKeywords) {
    if (lower.includes(keyword) && !context.lead.painPoints.includes(keyword)) {
      context.lead.painPoints.push(keyword);
    }
  }
  
  // Generate qualifying question
  if (context.lead.industry) {
    return `Great! So you run a ${context.lead.industry} business. What would you say is your biggest challenge right now - is it getting more leads, converting them, or maybe something else?`;
  }
  
  return "That's helpful context! Now, what's your biggest sales challenge at the moment? Is it generating leads, converting them to customers, or something else?";
}

// Generate presenting response
async function generatePresentingResponse(
  client: any,
  context: ConversationContext,
  message: string
): Promise<string> {
  const lower = message.toLowerCase();
  
  // Extract budget info if mentioned
  if (lower.includes('budget') || lower.includes('monthly') || lower.includes('$')) {
    if (lower.includes('500') || lower.includes('1000') || lower.includes('2000')) {
      context.lead.budget = 'pro';
    } else if (lower.includes('5000') || lower.includes('10000') || lower.includes('enterprise')) {
      context.lead.budget = 'enterprise';
    } else {
      context.lead.budget = 'starter';
    }
  }
  
  // Extract timeline
  if (lower.includes('now') || lower.includes('immediately') || lower.includes('asap')) {
    context.lead.timeline = 'immediate';
  } else if (lower.includes('month') || lower.includes('quarter')) {
    context.lead.timeline = 'planned';
  }
  
  // Present based on industry
  const industryPresentations: Record<string, string> = {
    restaurant: "For restaurants, we've seen incredible results. One client increased their table turnover by 30% using our AI flow management. Another reduced no-shows by 50%. What aspect would be most valuable for your operation?",
    hotel: "Hotels love our booking abandonment recovery - we've seen 40% reduction in lost bookings. Plus, our upsell automation typically increases revenue by 25%. Which area interests you most?",
    ecommerce: "Ecommerce brands typically see 15-30% of abandoned carts recovered through our intelligent follow-up sequences. We also double review responses. Which challenge is most pressing for you?",
    healthcare: "Healthcare clients love our no-show reduction - typically 50% fewer cancellations. We also save 20+ staff hours weekly on scheduling calls. What's your biggest frustration currently?",
    'real estate': "Real estate professionals see 3x more leads captured and nurtured with our 24/7 conversational AI. We also reduce showing no-shows by 60%. Is lead capture or scheduling your bigger challenge?"
  };
  
  if (context.lead.industry && industryPresentations[context.lead.industry]) {
    return industryPresentations[context.lead.industry];
  }
  
  return "Based on what you've shared, our AI automation could significantly help with your sales process. We typically see 30-50% improvements in conversion rates within the first month. Would you like to see how we'd approach your specific situation?";
}

// Generate objection handling response
async function generateObjectionResponse(
  client: any,
  context: ConversationContext,
  message: string
): Promise<string> {
  const lower = message.toLowerCase();
  
  const objectionHandlers: Record<string, string> = {
    'too expensive': "I completely understand budget is a consideration. Think of it this way - our starter package typically pays for itself within the first month through recovered leads alone. Plus, we offer flexible payment options. Would seeing an ROI breakdown help?",
    'not now': "Completely understand timing matters. We're happy to revisit this when you're ready. In the meantime, would you like me to send over some case studies from businesses similar to yours that might be relevant?",
    'already have': "Great - having existing systems means you understand the value. Our AI layer actually works alongside most existing tools to enhance them. What's your current solution not handling that you'd love to improve?",
    'need to think': "Of course, this is an important decision. Let me ask - is there something specific you're weighing? Sometimes talking through the details helps clarify whether it's a good fit.",
    'competitor': "That's a valid consideration. What sets us apart is our industry-specific optimization and the fact that we're built specifically for sales automation, not just general marketing. Would it help to see a direct comparison?",
    'not enough leads': "Actually, that's where we shine - our lead generation engine has found that most businesses have more leads than they realize, they just aren't converting them effectively. Want to see how we'd approach your specific situation?",
  };
  
  for (const [key, response] of Object.entries(objectionHandlers)) {
    if (lower.includes(key)) {
      return response;
    }
  }
  
  return "That's a fair point. Can you share what's driving that concern? Understanding the specifics helps me address it better and see if we can help.";
}

// Generate booking response
async function generateBookingResponse(
  client: any,
  context: ConversationContext,
  message: string
): Promise<string> {
  const lower = message.toLowerCase();
  
  // Extract email if provided
  const emailMatch = message.match(/[\w.-]+@[\w.-]+\.\w+/);
  if (emailMatch) {
    context.lead.email = emailMatch[0];
  }
  
  // Extract name
  const nameMatch = message.match(/(?:my name is|i'm|i am)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i);
  if (nameMatch) {
    context.lead.name = nameMatch[1];
  }
  
  if (lower.includes('yes') || lower.includes('sure') || lower.includes('okay') || lower.includes('book')) {
    return "Excellent! To schedule your demo, I'll need your email address. What's the best email to send the calendar invite to?";
  }
  
  return "I'd love to set up a personalized demo for you. What email address should I send the booking link to?";
}

// Generate closing response
async function generateClosingResponse(
  client: any,
  context: ConversationContext,
  message: string
): Promise<string> {
  const lower = message.toLowerCase();
  
  if (lower.includes('yes') || lower.includes('interested') || lower.includes('sounds good')) {
    context.lead.qualified = true;
    return "Fantastic! I've noted your interest in our LeadForge AI system. You should receive a calendar invite shortly. In the meantime, is there anything specific you'd like me to research or prepare for our call?";
  }
  
  return "No problem at all! Feel free to reach out when you're ready to explore how LeadForge can help grow your business. I'll be here whenever you need me. Is there anything else I can help with in the meantime?";
}

// Generate fallback response
async function generateFallbackResponse(
  client: any,
  context: ConversationContext,
  message: string
): Promise<string> {
  // Use GPT-4 to generate contextually appropriate response
  try {
    const response = await client.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: buildSystemPrompt(context.lead.industry) },
        ...context.messages.slice(-5).map(m => ({
          role: m.role,
          content: m.content,
        })),
        { role: 'user', content: message },
      ],
      max_tokens: 300,
      temperature: 0.7,
    });
    
    return response.choices[0]?.message?.content || "I'm not sure I understand. Could you tell me more about your business and what you're looking to achieve?";
  } catch {
    return "I'd love to help you further. Could you share a bit more about what you're looking to accomplish?";
  }
}

// Check if conversation is ready for demo booking
export function isReadyForDemo(context: ConversationContext): boolean {
  return (
    context.lead.industry !== undefined &&
    context.lead.painPoints.length > 0 &&
    context.lead.qualified
  );
}

// Get conversation summary for escalation
export function getConversationSummary(context: ConversationContext): string {
  return `
INDUSTRY: ${context.lead.industry || 'Not specified'}
COMPANY: ${context.lead.company || 'Not specified'}
LEAD NAME: ${context.lead.name || 'Not specified'}
EMAIL: ${context.lead.email || 'Not specified'}
PAIN POINTS: ${context.lead.painPoints.join(', ') || 'Not specified'}
BUDGET: ${context.lead.budget || 'Not specified'}
TIMELINE: ${context.lead.timeline || 'Not specified'}
QUALIFIED: ${context.lead.qualified ? 'YES' : 'NO'}
STATE: ${context.state}
ESCALATION REASON: ${context.escalationReason || 'N/A'}
`;
}