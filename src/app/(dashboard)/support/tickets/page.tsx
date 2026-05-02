'use client'

import { useState } from 'react'
import { 
  MessageSquare, 
  Plus, 
  Search, 
  Filter,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  MoreVertical
} from 'lucide-react'
import { TicketStatus, TicketPriority } from '@/types/support'

interface TicketPreview {
  id: string
  subject: string
  status: TicketStatus
  priority: TicketPriority
  lastUpdate: string
  unreadCount?: number
}

const mockTickets: TicketPreview[] = [
  {
    id: '1',
    subject: 'Issue with LinkedIn automation connectivity',
    status: 'in_progress',
    priority: 'high',
    lastUpdate: '2 hours ago',
    unreadCount: 2
  },
  {
    id: '2',
    subject: 'Question about Elite plan billing',
    status: 'resolved',
    priority: 'medium',
    lastUpdate: '1 day ago'
  },
  {
    id: '3',
    subject: 'Apollo.io credit usage report request',
    status: 'open',
    priority: 'low',
    lastUpdate: '3 days ago'
  }
]

const getStatusColor = (status: TicketStatus) => {
  switch (status) {
    case 'open': return 'text-blue-500 bg-blue-500/10 border-blue-500/20'
    case 'in_progress': return 'text-amber-500 bg-amber-500/10 border-amber-500/20'
    case 'resolved': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20'
    case 'closed': return 'text-zinc-500 bg-zinc-500/10 border-zinc-500/20'
    default: return 'text-zinc-500 bg-zinc-500/10 border-zinc-500/20'
  }
}

const getPriorityColor = (priority: TicketPriority) => {
  switch (priority) {
    case 'low': return 'text-zinc-400'
    case 'medium': return 'text-blue-400'
    case 'high': return 'text-amber-400'
    case 'urgent': return 'text-red-400'
    default: return 'text-zinc-400'
  }
}

export default function TicketsPage() {
  const [filter, setFilter] = useState<'all' | 'open' | 'resolved'>('all')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Support Tickets</h1>
          <p className="text-sm text-zinc-400">Manage your inquiries and technical issues.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all shadow-lg shadow-blue-600/20 font-medium">
          <Plus className="w-4 h-4" />
          New Ticket
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2 p-1 bg-zinc-900/50 border border-zinc-800 rounded-xl">
          <button 
            onClick={() => setFilter('all')}
            className={`px-4 py-1.5 rounded-lg text-sm transition-all ${filter === 'all' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            All Tickets
          </button>
          <button 
            onClick={() => setFilter('open')}
            className={`px-4 py-1.5 rounded-lg text-sm transition-all ${filter === 'open' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            Open
          </button>
          <button 
            onClick={() => setFilter('resolved')}
            className={`px-4 py-1.5 rounded-lg text-sm transition-all ${filter === 'resolved' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            Resolved
          </button>
        </div>

        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search tickets..."
            className="w-full pl-9 pr-4 py-2 bg-zinc-900/50 border border-zinc-800 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
          />
        </div>
      </div>

      <div className="space-y-3">
        {mockTickets.map((ticket) => (
          <div 
            key={ticket.id}
            className="group flex items-center justify-between p-4 bg-zinc-900/30 border border-zinc-800 hover:border-zinc-700 rounded-2xl transition-all cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <div className={`mt-1 w-2 h-2 rounded-full ${ticket.unreadCount ? 'bg-blue-500 animate-pulse' : 'bg-transparent'}`} />
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-medium text-white group-hover:text-blue-400 transition-colors">{ticket.subject}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${getStatusColor(ticket.status)}`}>
                    {ticket.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-zinc-500">
                  <span className="flex items-center gap-1 capitalize">
                    <Clock className="w-3 h-3" />
                    Updated {ticket.lastUpdate}
                  </span>
                  <span className={`flex items-center gap-1 capitalize ${getPriorityColor(ticket.priority)}`}>
                    <AlertCircle className="w-3 h-3" />
                    {ticket.priority} priority
                  </span>
                  <span className="text-zinc-600">ID: #{ticket.id.padStart(5, '0')}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {ticket.unreadCount && (
                <span className="px-2 py-0.5 bg-blue-600 text-white text-[10px] font-bold rounded-full">
                  {ticket.unreadCount} NEW
                </span>
              )}
              <button className="p-2 text-zinc-600 hover:text-white transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* AI Help Section */}
      <div className="mt-12 p-6 bg-blue-600/5 border border-blue-600/20 rounded-3xl flex flex-col md:flex-row items-center gap-6">
        <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center shrink-0">
          <MessageSquare className="w-8 h-8 text-blue-500" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-white">Ask LeadForge AI Support</h3>
          <p className="text-sm text-zinc-400">Our support AI can resolve most technical inquiries instantly by searching our knowledge base.</p>
        </div>
        <button className="md:ml-auto px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-all">
          Start AI Chat
        </button>
      </div>
    </div>
  )
}
