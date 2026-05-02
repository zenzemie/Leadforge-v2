import { PlanType } from './index'

export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed'
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent'
export type SupportSenderType = 'user' | 'agent' | 'ai'

export interface SupportTicket {
  id: string
  userId: string
  subject: string
  status: TicketStatus
  priority: TicketPriority
  createdAt: string
  updatedAt: string
}

export interface SupportMessage {
  id: string
  ticketId: string
  senderId?: string
  senderType: SupportSenderType
  content: string
  createdAt: string
}

export interface KBArticle {
  id: string
  categoryId?: string
  title: string
  slug: string
  content: string
  excerpt?: string
  isPublished: boolean
  isEliteOnly: boolean
  createdAt: string
  updatedAt: string
}

export interface KBCategory {
  id: string
  name: string
  slug: string
  description?: string
  createdAt: string
}

export interface ServiceHealth {
  id: string
  serviceName: string
  status: 'up' | 'down' | 'degraded'
  latencyMs?: number
  lastChecked: string
}
