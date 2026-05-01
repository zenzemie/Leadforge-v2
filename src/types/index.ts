// Lead Types
export interface Lead {
  id: string
  userId: string
  name: string
  email: string
  phone?: string
  company: string
  jobTitle: string
  industry: string
  employeeCount?: number
  annualRevenue?: number
  website?: string
  location?: string
  linkedinUrl?: string
  score: number
  status: LeadStatus
  source: LeadSource
  tags: string[]
  notes?: string
  lastContactedAt?: string
  createdAt: string
  updatedAt: string
}

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'proposal' | 'negotiation' | 'won' | 'lost'
export type LeadSource = 'google_places' | 'apollo' | 'linkedin' | 'builtwith' | 'semrush' | 'manual' | 'referral'

// Lead Scoring
export interface LeadScoringData {
  revenuePotential: number
  techCompatibility: number
  fundingActivity: number
  reputationScore: number
  seasonalIndicator: number
  engagementScore: number
}

// Campaign Types
export interface Campaign {
  id: string
  userId: string
  name: string
  description?: string
  industry: IndustryType
  status: CampaignStatus
  channels: Channel[]
  sequenceSteps: SequenceStep[]
  createdAt: string
  updatedAt: string
}

export type CampaignStatus = 'draft' | 'active' | 'paused' | 'completed'
export type IndustryType = 'restaurant' | 'hotel' | 'ecommerce' | 'healthcare' | 'real_estate' | 'saas' | 'other'
export type Channel = 'linkedin' | 'email' | 'whatsapp' | 'sms'

export interface SequenceStep {
  id: string
  order: number
  channel: Channel
  template: string
  delayDays: number
  condition?: string
}

// Funnel Types
export interface Funnel {
  id: string
  userId: string
  name: string
  industry: IndustryType
  pages: FunnelPage[]
  status: 'active' | 'paused' | 'draft'
  createdAt: string
}

export interface FunnelPage {
  id: string
  type: 'landing' | 'pricing' | 'demo' | 'thank_you'
  title: string
  content: string
  ctaText: string
  ctaUrl?: string
}

// Conversation Types
export interface Conversation {
  id: string
  leadId: string
  userId: string
  messages: Message[]
  status: 'active' | 'pending_human' | 'closed'
  assignedAt: string
  lastMessageAt: string
}

export interface Message {
  id: string
  content: string
  sender: 'ai' | 'human' | 'lead'
  timestamp: string
}

// User & Auth Types
export interface User {
  id: string
  email: string
  name: string
  avatarUrl?: string
  plan: PlanType
  stripeCustomerId?: string
  createdAt: string
}

export type PlanType = 'starter' | 'pro' | 'elite' | 'enterprise'

// Payment Types
export interface Subscription {
  id: string
  userId: string
  plan: PlanType
  status: 'active' | 'past_due' | 'canceled' | 'trialing'
  currentPeriodStart: string
  currentPeriodEnd: string
  cancelAtPeriodEnd: boolean
}

export interface PaymentRecord {
  id: string
  userId: string
  amount: number
  currency: string
  status: 'succeeded' | 'pending' | 'failed'
  stripePaymentIntentId: string
  createdAt: string
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

// Dashboard Stats
export interface DashboardStats {
  totalLeads: number
  activeCampaigns: number
  conversionRate: number
  monthlyRevenue: number
  recentActivity: ActivityItem[]
}

export interface ActivityItem {
  id: string
  type: 'lead_added' | 'campaign_sent' | 'payment_received' | 'demo_booked'
  description: string
  timestamp: string
}

// Notification Types
export interface Notification {
  id: string
  userId: string
  type: 'lead_alert' | 'payment' | 'campaign_update' | 'system'
  title: string
  message: string
  read: boolean
  createdAt: string
}