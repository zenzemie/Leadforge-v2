/**
 * LeadForge AI - Psychological Outreach & Response Engine
 * Handles multi-channel outreach sequences with AI-driven personalization
 * and behavioral adaptation.
 */

import OpenAI from 'openai';
import { getOpenAIClient, INDUSTRY_KNOWLEDGE } from './openai-assistant';

export type OutreachChannel = 'email' | 'linkedin' | 'sms' | 'whatsapp';

export interface OutreachStep {
  id: string;
  channel: OutreachChannel;
  delayDays: number;
  templateName: string;
  subject?: string;
}

export interface OutreachSequence {
  id: string;
  name: string;
  industry: string;
  steps: OutreachStep[];
}

export interface LeadData {
  id: string;
  name: string;
  company: string;
  industry: string;
  title: string;
  email: string;
  phone?: string;
  linkedinUrl?: string;
  techStack?: string[];
  recentNews?: string;
  painPoints?: string[];
}

export class OutreachEngine {
  // Lazy initialization - client created on first use, not during construction
  private openai: OpenAI | null = null;

  constructor() {
    // No longer initializes OpenAI client here - lazy initialization
  }

  private getOpenAI(): OpenAI {
    if (!this.openai) {
      this.openai = getOpenAIClient();
    }
    return this.openai;
  }

  /**
   * Generate a highly personalized message using OpenAI
   */
  async generatePersonalizedMessage(
    lead: LeadData,
    step: OutreachStep,
    context?: string
  ): Promise<{ subject?: string; body: string }> {
    const industryData = INDUSTRY_KNOWLEDGE[lead.industry as keyof typeof INDUSTRY_KNOWLEDGE];
    
    const prompt = `
      You are a high-end sales consultant at LeadForge AI. 
      Your goal is to write a personalized ${step.channel} message to a prospect.
      
      PROSPECT INFO:
      Name: ${lead.name}
      Title: ${lead.title}
      Company: ${lead.company}
      Industry: ${lead.industry}
      Tech Stack: ${lead.techStack?.join(', ') || 'Unknown'}
      Recent News: ${lead.recentNews || 'None'}
      
      INDUSTRY PAIN POINTS:
      ${industryData?.painPoints.join('\n') || 'General business growth'}
      
      MESSAGE TYPE: ${step.templateName}
      CHANNEL: ${step.channel}
      ${context ? `ADDITIONAL CONTEXT: ${context}` : ''}
      
      GUIDELINES:
      1. Be professional but personable (not robotic).
      2. Mention a specific pain point relevant to their industry.
      3. If tech stack is known, reference how LeadForge complements it.
      4. Keep it short and focused on a single call to action (usually a brief chat or demo).
      5. For LinkedIn, keep it extra concise.
      6. For SMS, keep it under 160 characters.
      
      Write the message now. 
      If it's an email, include a "Subject:" line at the top.
    `;

    const response = await this.getOpenAI().chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: 'You are an expert in psychological sales outreach.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
    });

    const content = response.choices[0].message.content || '';
    
    if (step.channel === 'email') {
      const subjectMatch = content.match(/Subject:\s*(.*)/i);
      const body = content.replace(/Subject:\s*.*\n?/i, '').trim();
      return {
        subject: subjectMatch ? subjectMatch[1] : `Special inquiry for ${lead.company}`,
        body
      };
    }

    return { body: content.trim() };
  }

  /**
   * Execute an outreach step
   */
  async executeStep(lead: LeadData, step: OutreachStep, sequenceId: string) {
    console.log(`Executing ${step.channel} step for ${lead.name} (${lead.company})`);
    
    const message = await this.generatePersonalizedMessage(lead, step);
    
    // In a real implementation, we would call the respective APIs here
    switch (step.channel) {
      case 'email':
        await this.sendEmail(lead.email, message.subject!, message.body);
        break;
      case 'linkedin':
        if (lead.linkedinUrl) {
          await this.sendLinkedInMessage(lead.linkedinUrl, message.body);
        }
        break;
      case 'sms':
        if (lead.phone) {
          await this.sendSMS(lead.phone, message.body);
        }
        break;
    }

    // Update lead status in database
    // await this.updateLeadOutreachStatus(lead.id, sequenceId, step.id);
  }

  /**
   * Behavioral Response Adaptation
   * Adjusts the next steps in the sequence based on lead behavior (opens, clicks, replies)
   */
  async adaptSequence(leadId: string, event: 'open' | 'click' | 'reply', content?: string) {
    if (event === 'reply' && content) {
      // Use LLM to analyze sentiment and adjust tone
      const analysis = await this.analyzeResponse(content);
      
      if (analysis.sentiment === 'positive') {
        // Accelerate to demo booking
        console.log(`Positive reply from lead ${leadId}. Escalating...`);
      } else if (analysis.sentiment === 'objection') {
        // Switch to objection-handling sequence
        console.log(`Objection from lead ${leadId}: ${analysis.objection}. Adapting...`);
      }
    }
  }

  private async analyzeResponse(content: string) {
    const response = await this.getOpenAI().chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: 'Analyze the sentiment and intent of this sales prospect reply.' },
        { role: 'user', content }
      ],
      response_format: { type: 'json_object' }
    });
    
    // Simplified JSON logic for demo purposes
    return JSON.parse(response.choices[0].message.content || '{}');
  }

  // Mock API calls
  private async sendEmail(to: string, subject: string, body: string) {
    console.log(`[Email Sent] To: ${to}, Subject: ${subject}`);
    // Integration point: SendGrid / Postmark
  }

  private async sendLinkedInMessage(profileUrl: string, body: string) {
    console.log(`[LinkedIn Sent] To: ${profileUrl}`);
    // Integration point: Proxycurl / Scrupp
  }

  private async sendSMS(phone: string, body: string) {
    console.log(`[SMS Sent] To: ${phone}`);
    // Integration point: Twilio
  }
}

// Default Sequence for Restaurants
export const RESTAURANT_SEQUENCE: OutreachSequence = {
  id: 'rest-seq-001',
  name: 'Restaurant Growth Sequence',
  industry: 'restaurants',
  steps: [
    { id: 's1', channel: 'linkedin', delayDays: 0, templateName: 'Connection Request' },
    { id: 's2', channel: 'email', delayDays: 1, templateName: 'Industry Pain Point Intro' },
    { id: 's3', channel: 'linkedin', delayDays: 2, templateName: 'Case Study Follow-up' },
    { id: 's4', channel: 'sms', delayDays: 4, templateName: 'Quick Question' },
    { id: 's5', channel: 'email', delayDays: 7, templateName: 'Scarcity Offer' },
  ]
};
