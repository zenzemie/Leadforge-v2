/**
 * LeadForge AI - Demo Page
 * Showcase the sales conversation AI and booking system
 */

import LeadForgeChatBot from '@/components/LeadForgeChatBot';

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-transparent to-purple-900/20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-600/20 rounded-full blur-3xl" />
        
        <nav className="relative z-10 flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold">LeadForge AI</span>
          </div>
          <a href="#pricing" className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-medium transition-colors">
            View Pricing
          </a>
        </nav>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 pt-20 pb-32 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-8">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-sm text-indigo-300">AI Sales Assistant Demo</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              Your 24/7 AI Sales Agent
            </span>
          </h1>
          
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-12">
            Experience how our intelligent conversation AI qualifies leads, handles objections, 
            and books demos automatically—while you focus on closing deals.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#try-it" className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-medium transition-colors flex items-center gap-2">
              <span>Try the Chatbot</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="#how-it-works" className="px-8 py-4 bg-zinc-800 hover:bg-zinc-700 rounded-xl font-medium transition-colors">
              See How It Works
            </a>
          </div>
        </div>
      </header>
      
      {/* Features Section */}
      <section id="how-it-works" className="px-6 py-24 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-16">How the AI Conversation System Works</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
            <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Intelligent Qualification</h3>
            <p className="text-zinc-400">
              The AI automatically identifies industry, company size, budget, and pain points 
              through natural conversation—no forms required.
            </p>
          </div>
          
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
            <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl">💬</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Objection Handling</h3>
            <p className="text-zinc-400">
              Industry-specific objection responses are ready for price concerns, competitor questions, 
              and timing objections.
            </p>
          </div>
          
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
            <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl">📅</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Auto Demo Booking</h3>
            <p className="text-zinc-400">
              When a prospect is qualified, the AI seamlessly transitions to booking a demo 
              with calendar integration.
            </p>
          </div>
        </div>
      </section>
      
      {/* Live Demo Section */}
      <section id="try-it" className="px-6 py-24 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Try It Live</h2>
          <p className="text-zinc-400">Click the chat button in the bottom right corner to start a conversation</p>
        </div>
        
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex gap-1">
              <span className="w-3 h-3 bg-red-500 rounded-full" />
              <span className="w-3 h-3 bg-yellow-500 rounded-full" />
              <span className="w-3 h-3 bg-green-500 rounded-full" />
            </div>
            <span className="text-sm text-zinc-500">leadforge.ai/demo</span>
          </div>
          
          <div className="bg-black rounded-2xl p-12 text-center border border-zinc-800">
            <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-2">AI Sales Assistant Active</h3>
            <p className="text-zinc-400 mb-6">Start chatting to see how it qualifies leads and handles objections</p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-sm text-emerald-400">Ready to help</span>
            </div>
          </div>
        </div>
      </section>
      
      {/* Pricing Section */}
      <section id="pricing" className="px-6 py-24 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">Simple, Transparent Pricing</h2>
        <p className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto">
          Choose the package that fits your business size. All plans include the AI conversation system.
        </p>
        
        <div className="grid md:grid-cols-4 gap-6">
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
            <h3 className="text-lg font-semibold text-zinc-400 mb-2">Starter</h3>
            <div className="mb-4">
              <span className="text-4xl font-bold">$997</span>
              <span className="text-zinc-500"> setup</span>
            </div>
            <p className="text-2xl font-bold text-indigo-400 mb-1">$297<span className="text-sm text-zinc-500">/mo</span></p>
            <p className="text-sm text-zinc-500 mb-6">For small businesses</p>
            <ul className="space-y-2 text-sm text-zinc-300">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                AI Chatbot
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                500 leads/mo
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Email support
              </li>
            </ul>
          </div>
          
          <div className="p-6 bg-indigo-600/10 border border-indigo-500/30 rounded-2xl ring-1 ring-indigo-500/50">
            <div className="inline-block px-3 py-1 bg-indigo-600 text-white text-xs font-medium rounded-full mb-4">Most Popular</div>
            <h3 className="text-lg font-semibold text-white mb-2">Pro</h3>
            <div className="mb-4">
              <span className="text-4xl font-bold">$1,997</span>
              <span className="text-zinc-500"> setup</span>
            </div>
            <p className="text-2xl font-bold text-indigo-400 mb-1">$597<span className="text-sm text-zinc-500">/mo</span></p>
            <p className="text-sm text-zinc-500 mb-6">For medium businesses</p>
            <ul className="space-y-2 text-sm text-zinc-300">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                AI Chatbot + Voice
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                2,000 leads/mo
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Priority support
              </li>
            </ul>
          </div>
          
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
            <h3 className="text-lg font-semibold text-zinc-400 mb-2">Elite</h3>
            <div className="mb-4">
              <span className="text-4xl font-bold">$4,997</span>
              <span className="text-zinc-500"> setup</span>
            </div>
            <p className="text-2xl font-bold text-indigo-400 mb-1">$1,197<span className="text-sm text-zinc-500">/mo</span></p>
            <p className="text-sm text-zinc-500 mb-6">For large businesses</p>
            <ul className="space-y-2 text-sm text-zinc-300">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Full AI Suite
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                10,000 leads/mo
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Dedicated support
              </li>
            </ul>
          </div>
          
          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
            <h3 className="text-lg font-semibold text-zinc-400 mb-2">Enterprise</h3>
            <p className="text-zinc-500 mb-4">Custom pricing</p>
            <p className="text-sm text-zinc-500 mb-6">For organizations with 10+ users</p>
            <ul className="space-y-2 text-sm text-zinc-300">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Everything in Elite
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Unlimited leads
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                White-glove onboarding
              </li>
            </ul>
          </div>
        </div>
      </section>
      
      {/* Chatbot Component */}
      <LeadForgeChatBot 
        position="bottom-right"
        primaryColor="#6366f1"
      />
    </div>
  );
}