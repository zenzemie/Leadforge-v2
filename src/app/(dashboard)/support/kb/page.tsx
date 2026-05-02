'use client'

import { useState } from 'react'
import { 
  BookOpen, 
  Search, 
  ChevronRight, 
  FileText, 
  Sparkles,
  PlayCircle,
  ShieldCheck,
  ArrowLeft
} from 'lucide-react'
import Link from 'next/link'

const categories = [
  { id: 'getting-started', name: 'Getting Started', icon: Sparkles, count: 12 },
  { id: 'automation', name: 'Automation Pipes', icon: PlayCircle, count: 8 },
  { id: 'security', name: 'Security & RLS', icon: ShieldCheck, count: 5 },
  { id: 'integrations', name: 'Third-party APIs', icon: BookOpen, count: 15 },
]

const recentArticles = [
  { 
    title: 'How to configure your first lead discovery campaign',
    slug: 'configure-first-campaign',
    category: 'Getting Started',
    excerpt: 'Step-by-step guide to setting up your first automated lead discovery engine.'
  },
  { 
    title: 'Optimizing LinkedIn outreach for high conversion',
    slug: 'optimize-linkedin-outreach',
    category: 'Automation Pipes',
    excerpt: 'Learn the psychological triggers that get your connection requests accepted.'
  },
  { 
    title: 'Enterprise-grade security features for Elite clients',
    slug: 'elite-security-features',
    category: 'Security & RLS',
    excerpt: 'Deep dive into our data isolation and audit logging systems.',
    isElite: true
  }
]

export default function KBPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/support" className="p-2 text-zinc-500 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">Knowledge Base</h1>
          <p className="text-sm text-zinc-400">Everything you need to know about LeadForge AI.</p>
        </div>
      </div>

      {/* Hero Search */}
      <div className="p-12 bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-zinc-800 rounded-3xl flex flex-col items-center text-center space-y-6">
        <h2 className="text-3xl font-bold text-white">How can we help you today?</h2>
        <div className="relative w-full max-w-2xl group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search documentation..."
            className="w-full pl-12 pr-4 py-4 bg-zinc-900 border border-zinc-700 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl hover:border-zinc-700 transition-all cursor-pointer group">
            <cat.icon className="w-8 h-8 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold text-white">{cat.name}</h3>
            <p className="text-xs text-zinc-500 mt-1">{cat.count} articles</p>
          </div>
        ))}
      </div>

      {/* Popular Articles */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white">Popular Articles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recentArticles.map((article) => (
            <div key={article.slug} className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-2xl hover:bg-zinc-900/50 transition-all group cursor-pointer relative overflow-hidden">
              {article.isElite && (
                <div className="absolute top-0 right-0 px-3 py-1 bg-amber-500 text-black text-[10px] font-bold rounded-bl-xl">
                  ELITE
                </div>
              )}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">{article.category}</span>
                <h4 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">{article.title}</h4>
                <p className="text-sm text-zinc-500 line-clamp-2">{article.excerpt}</p>
                <div className="pt-2 flex items-center text-sm font-medium text-zinc-400 group-hover:text-white transition-colors">
                  Read Article <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
