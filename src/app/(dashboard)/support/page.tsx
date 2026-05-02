import Link from 'next/link'
import { 
  BookOpen, 
  LifeBuoy, 
  Activity, 
  Search, 
  MessageSquare, 
  ChevronRight,
  ShieldAlert,
  Clock
} from 'lucide-react'
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";

export default function SupportPage() {
  return (
    <DashboardLayout>
      <Header title="Support & Help Center" />
      <div className="space-y-8 animate-in fade-in duration-500">
        <p className="text-zinc-400">Get the most out of LeadForge AI with our resources and direct support.</p>

      {/* Quick Search */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-zinc-500 group-focus-within:text-blue-500 transition-colors" />
        </div>
        <input
          type="text"
          className="block w-full pl-12 pr-4 py-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
          placeholder="Search for articles, guides, or troubleshooting..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Knowledge Base */}
        <Link 
          href="/support/kb"
          className="group relative p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl hover:border-blue-500/50 transition-all overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <BookOpen className="w-24 h-24 text-blue-500" />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">Knowledge Base</h3>
              <p className="text-sm text-zinc-400 mt-1">Detailed guides and documentation for all features.</p>
            </div>
            <div className="flex items-center text-sm text-blue-500 font-medium pt-2">
              Explore Articles <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </div>
        </Link>

        {/* Support Tickets */}
        <Link 
          href="/support/tickets"
          className="group relative p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl hover:border-purple-500/50 transition-all overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <MessageSquare className="w-24 h-24 text-purple-500" />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-purple-500" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors">Direct Support</h3>
              <p className="text-sm text-zinc-400 mt-1">Open a ticket and chat with our AI or support team.</p>
            </div>
            <div className="flex items-center text-sm text-purple-500 font-medium pt-2">
              Manage Tickets <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </div>
        </Link>

        {/* System Status */}
        <Link 
          href="/support/monitor"
          className="group relative p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl hover:border-emerald-500/50 transition-all overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <Activity className="w-24 h-24 text-emerald-500" />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">System Status</h3>
              <p className="text-sm text-zinc-400 mt-1">Real-time monitoring of our lead engine and APIs.</p>
            </div>
            <div className="flex items-center text-sm text-emerald-500 font-medium pt-2">
              View Health <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </div>
        </Link>
      </div>

      {/* Elite Client Support Section */}
      <div className="p-8 bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <ShieldAlert className="w-32 h-32 text-amber-500" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-xs font-bold text-amber-500 uppercase tracking-widest">
              Elite Priority
            </div>
            <h2 className="text-2xl font-bold text-white">Elite 24/7 Technical Support</h2>
            <p className="text-zinc-400 max-w-xl">
              As an Elite member, you have access to our dedicated technical engineers and sub-10 minute response times. 
              Your outreach pipes are monitored around the clock.
            </p>
          </div>
          <button className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-2xl transition-all shadow-lg shadow-amber-500/20">
            Request Priority Call
          </button>
        </div>
      </div>

      {/* Common Questions Preview */}
      <div className="space-y-4 pt-8">
        <h2 className="text-xl font-bold text-white">Common Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            "How do I integrate Apollo.io API keys?",
            "Setting up custom tracking domains",
            "Improving lead deliverability rates",
            "Automation sequence best practices"
          ].map((q, i) => (
            <div key={i} className="p-4 bg-zinc-900/30 border border-zinc-800/50 rounded-2xl flex items-center justify-between hover:bg-zinc-800/30 transition-colors cursor-pointer group">
              <span className="text-zinc-300 group-hover:text-white transition-colors">{q}</span>
              <ChevronRight className="w-4 h-4 text-zinc-600" />
            </div>
          ))}
        </div>
      </div>
    </div>
    </DashboardLayout>
  )
}
