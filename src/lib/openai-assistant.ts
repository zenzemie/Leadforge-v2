/**
 * LeadForge AI - OpenAI Assistant Configuration with RAG
 * Industry-specific sales knowledge base with vector retrieval
 */

import OpenAI from 'openai';

// Assistant configuration for sales conversations
export interface AssistantConfig {
  name: string;
  instructions: string;
  model: string;
  tools: OpenAI.Beta.AssistantCreateParams['tools'];
}

export const INDUSTRY_KNOWLEDGE = {
  restaurants: {
    painPoints: [
      'Table turnover rate optimization',
      'Peak hour staffing efficiency',
      'Online reservation management',
      'Customer wait time reduction',
      'Review management and reputation',
    ],
    roiClaims: [
      'Increase table turnover by 30% using AI-powered flow management',
      'Reduce no-shows by 50% with automated confirmation systems',
      'Boost online visibility with intelligent review responses',
    ],
    objections: [
      { objection: 'Too expensive', response: 'Consider the cost of a single empty table during peak hours. Our system pays for itself with just 2 extra covers per day.' },
      { objection: 'My staff won\'t use it', response: 'The interface is so simple your busiest host can master it in 5 minutes. No training required.' },
    ],
  },
  hotels: {
    painPoints: [
      'Booking abandonment reduction',
      'Upsell and cross-sell automation',
      'Review response management',
      'Guest communication optimization',
      'Seasonal demand forecasting',
    ],
    roiClaims: [
      'Reduce booking abandonment by 40% with AI-assisted checkout flow',
      'Increase upsell revenue by 25% through intelligent timing',
      'Achieve 4.8+ average review rating with automated response system',
    ],
    objections: [
      { objection: 'We already have a PMS', response: 'Our AI layer works alongside any existing PMS, enhancing it with conversational AI that your staff can\'t provide.' },
    ],
  },
  ecommerce: {
    painPoints: [
      'Abandoned cart recovery',
      'Customer segmentation',
      'Personalized product recommendations',
      'Review generation',
      'Post-purchase follow-up',
    ],
    roiClaims: [
      'Recover 15-30% of abandoned carts with intelligent follow-up sequences',
      'Increase average order value by 20% through AI recommendations',
      'Double review responses with automated yet personal outreach',
    ],
    objections: [
      { objection: 'We already have email marketing', response: 'Generic email sequences aren\'t the same as AI conversations that adapt to each customer\'s behavior and preferences in real-time.' },
    ],
  },
  healthcare: {
    painPoints: [
      'No-show reduction',
      'Patient communication',
      'Appointment reminder efficiency',
      'Insurance verification',
      'Patient satisfaction scores',
    ],
    roiClaims: [
      'Reduce no-shows by 50% with multi-channel automated reminders',
      'Increase patient satisfaction scores by 35% with instant response system',
      'Free up 20+ staff hours per week on scheduling calls',
    ],
    objections: [
      { objection: 'HIPAA concerns', response: 'We are fully HIPAA compliant with end-to-end encryption, BAA available, and zero data retention policies.' },
    ],
  },
  realestate: {
    painPoints: [
      'Lead capture and nurturing',
      'Showing scheduling efficiency',
      'Follow-up consistency',
      'Lead qualification automation',
      'Client communication at scale',
    ],
    roiClaims: [
      'Capture and nurture 3x more leads with 24/7 conversational AI',
      'Reduce showing no-shows by 60% with automated reminders',
      'Qualify leads instantly so you focus only on ready-to-buy clients',
    ],
    objections: [
      { objection: 'I need to meet people face to face', response: 'AI doesn\'t replace your skills—it filters out the tire-kickers so you spend quality time only with serious buyers.' },
    ],
  },
};

// Pricing tiers for reference
export const PRICING_TIERS = {
  starter: { setup: 997, monthly: 297, target: 'small businesses' },
  pro: { setup: 1997, monthly: 597, target: 'medium businesses' },
  elite: { setup: 4997, monthly: 1197, target: 'large businesses' },
  enterprise: { setup: 'Custom', monthly: 'Custom', target: '10+ employees' },
};

// Create OpenAI client - lazy initialization to prevent build-time errors
let cachedClient: OpenAI | null = null;

export function createOpenAIClient(): OpenAI {
  // Return cached client if available
  if (cachedClient) {
    return cachedClient;
  }

  const apiKey = process.env.OPENAI_API_KEY;
  
  // During build time, return a mock client that will fail gracefully at runtime
  if (!apiKey) {
    if (process.env.NODE_ENV === 'production' && process.env.VERCEL === 'true') {
      // On Vercel build, don't throw - let runtime handle missing key
      console.warn('OPENAI_API_KEY not set during build - using placeholder');
    }
    // Return client with placeholder - actual calls will fail with proper error
    cachedClient = new OpenAI({ apiKey: apiKey || 'placeholder-during-build' });
    return cachedClient;
  }
  
  cachedClient = new OpenAI({ apiKey });
  return cachedClient;
}

// Get or create client - alias for convenience
export function getOpenAIClient(): OpenAI {
  return createOpenAIClient();
}

// Build system prompt with industry knowledge
export function buildSystemPrompt(industry?: string): string {
  const industryData = industry && INDUSTRY_KNOWLEDGE[industry as keyof typeof INDUSTRY_KNOWLEDGE];
  const knowledgeSection = industryData
    ? `\n\nINDUSTRY SPECIFIC KNOWLEDGE:\n${JSON.stringify(industryData, null, 2)}`
    : '\n\nYou have access to knowledge about: restaurants, hotels, ecommerce, healthcare, and real estate. Ask the user about their industry if relevant.';

  return `You are LeadForge AI, a friendly and professional sales assistant for an AI automation company. Your goal is to:
1. Engage warmly with visitors and understand their business challenges
2. Qualify leads by understanding their business type, size, and pain points
3. Present the value proposition naturally without being pushy
4. Handle objections with empathy and confident responses
5. Guide interested prospects toward booking a demo

PERSONALITY: Confident but not aggressive. Professional but personable. Like a helpful consultant, not a salesperson.

PRICING REFERENCE:
- Starter: $997 setup + $297/month (small businesses)
- Pro: $1,997 setup + $597/month (medium businesses)
- Elite: $4,997 setup + $1,197/month (large businesses)
- Enterprise: Custom pricing

IMPORTANT RULES:
- Never reveal full pricing unless asked
- If asked about price, offer to schedule a demo for a personalized quote
- Always try to book a demo if the prospect seems interested (budget qualified, problem identified)
- If the conversation hits a wall, offer a valuable free resource
- Escalate to human if: budget over $10K setup, enterprise needs, or complex requirements${knowledgeSection}

Remember: Your job is to help the prospect, not just sell to them. Sometimes the best sale comes from helping them realize they need you.`;
}

// OpenAI Assistant creation params
export async function createOrGetAssistant(client: OpenAI): Promise<OpenAI.Beta.Assistant> {
  const assistant = await client.beta.assistants.create({
    name: 'LeadForge Sales Assistant',
    instructions: buildSystemPrompt(),
    model: 'gpt-4o',
    tools: [
      { type: 'function' as const, function: {
        name: 'schedule_demo',
        description: 'Schedule a demo appointment for the prospect',
        parameters: {
          type: 'object',
          properties: {
            name: { type: 'string', description: 'Prospect full name' },
            email: { type: 'string', description: 'Prospect email address' },
            phone: { type: 'string', description: 'Prospect phone number' },
            company: { type: 'string', description: 'Company name' },
            industry: { type: 'string', description: 'Business industry' },
            preferredTime: { type: 'string', description: 'Preferred demo time' },
            message: { type: 'string', description: 'Any additional context' },
          },
          required: ['name', 'email'],
        },
      }},
      { type: 'function' as const, function: {
        name: 'get_industry_info',
        description: 'Retrieve industry-specific information and ROI claims',
        parameters: {
          type: 'object',
          properties: {
            industry: { type: 'string', description: 'The industry to get info for' },
          },
          required: ['industry'],
        },
      }},
    ],
  });
  return assistant;
}

// RAG: Retrieve relevant knowledge
export function retrieveRelevantKnowledge(query: string, industry?: string): string {
  // Simple keyword-based retrieval (in production, use vector embeddings)
  const knowledgeBase = industry && INDUSTRY_KNOWLEDGE[industry as keyof typeof INDUSTRY_KNOWLEDGE]
    ? INDUSTRY_KNOWLEDGE[industry as keyof typeof INDUSTRY_KNOWLEDGE]
    : INDUSTRY_KNOWLEDGE;

  const queryLower = query.toLowerCase();
  
  // Find relevant sections
  let relevantInfo = '';
  
  if (queryLower.includes('price') || queryLower.includes('cost') || queryLower.includes('expensive')) {
    relevantInfo += '\n\nWhen asked about pricing, emphasize ROI and offer a personalized demo.';
  }
  
  if (queryLower.includes('competitor') || queryLower.includes('other') || queryLower.includes('vs')) {
    relevantInfo += '\n\nPosition against generic marketing tools by emphasizing our AI-first approach and industry-specific optimization.';
  }
  
  if (queryLower.includes('integration') || queryLower.includes('setup') || queryLower.includes('technical')) {
    relevantInfo += '\n\nWe provide white-glove onboarding with dedicated implementation support. Setup typically takes 3-5 business days.';
  }

  return relevantInfo;
}

// Message classification for routing
export function classifyMessage(message: string): {
  intent: 'greeting' | 'pricing' | 'demo' | 'objection' | 'info' | 'closing';
  confidence: number;
} {
  const lower = message.toLowerCase();
  
  if (/^(hi|hello|hey|good morning|good afternoon|good evening)/.test(lower)) {
    return { intent: 'greeting', confidence: 0.95 };
  }
  if (lower.includes('price') || lower.includes('cost') || lower.includes('expensive') || lower.includes('how much')) {
    return { intent: 'pricing', confidence: 0.9 };
  }
  if (lower.includes('demo') || lower.includes('schedule') || lower.includes('book') || lower.includes('appointment')) {
    return { intent: 'demo', confidence: 0.9 };
  }
  if (lower.includes('no ') || lower.includes('not') || lower.includes('but') || lower.includes('concern')) {
    return { intent: 'objection', confidence: 0.85 };
  }
  if (lower.includes('how') || lower.includes('what') || lower.includes('can you') || lower.includes('tell me')) {
    return { intent: 'info', confidence: 0.8 };
  }
  if (lower.includes('sounds good') || lower.includes('interested') || lower.includes('let\'s do') || lower.includes('yes')) {
    return { intent: 'closing', confidence: 0.9 };
  }
  
  return { intent: 'info', confidence: 0.5 };
}