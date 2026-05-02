'use client'

import { 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle,
  Clock,
  Zap,
  Globe,
  Database,
  ArrowLeft
} from 'lucide-react'
import Link from 'next/link'

const services = [
  { name: 'Lead Discovery Engine', status: 'healthy', latency: '45ms', uptime: '99.99%' },
  { name: 'OpenAI Orchestrator', status: 'healthy', latency: '210ms', uptime: '99.95%' },
  { name: 'Apollo.io Bridge', status: 'healthy', latency: '120ms', uptime: '99.9%' },
  { name: 'LinkedIn Automation Hub', status: 'degraded', latency: '850ms', uptime: '98.5%' },
  { name: 'Stripe Payment Processor', status: 'healthy', latency: '35ms', uptime: '100%' },
  { name: 'Email Delivery Pipe', status: 'healthy', latency: '15ms', uptime: '99.99%' },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'healthy': return <CheckCircle2 className="w-5 h-5 text-emerald-500" />
    case 'degraded': return <AlertTriangle className="w-5 h-5 text-amber-500" />
    case 'down': return <XCircle className="w-5 h-5 text-red-500" />
    default: return <CheckCircle2 className="w-5 h-5 text-zinc-500" />
  }
}

export default function MonitorPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/support" className="p-2 text-zinc-500 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">System Health</h1>
          <p className="text-sm text-zinc-400">Real-time status of LeadForge AI infrastructure.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-400">Overall Status</span>
            <div className="px-2 py-1 bg-emerald-500/10 text-emerald-500 text-[10px] font-bold rounded-full">ALL SYSTEMS GO</div>
          </div>
          <div className="text-3xl font-bold text-white">99.98%</div>
          <p className="text-xs text-zinc-500">Average uptime across all services</p>
        </div>
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-400">Global Latency</span>
            <Zap className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-white">124ms</div>
          <p className="text-xs text-zinc-500">P99 response time across nodes</p>
        </div>
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-400">Active Pipelines</span>
            <Activity className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-3xl font-bold text-white">1,284</div>
          <p className="text-xs text-zinc-500">Lead discovery tasks in flight</p>
        </div>
      </div>

      <div className="bg-zinc-900/30 border border-zinc-800 rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <h2 className="font-semibold text-white">Service Infrastructure</h2>
          <div className="flex items-center gap-4 text-xs text-zinc-500">
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-500" /> Healthy</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-amber-500" /> Degraded</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500" /> Down</span>
          </div>
        </div>
        <div className="divide-y divide-zinc-800">
          {services.map((service) => (
            <div key={service.name} className="p-6 flex items-center justify-between hover:bg-zinc-800/20 transition-colors">
              <div className="flex items-center gap-4">
                {getStatusIcon(service.status)}
                <div>
                  <h3 className="text-sm font-medium text-white">{service.name}</h3>
                  <p className="text-xs text-zinc-500">Last checked 2 mins ago</p>
                </div>
              </div>
              <div className="flex items-center gap-12">
                <div className="text-right">
                  <div className="text-xs text-zinc-500 mb-1">Latency</div>
                  <div className="text-sm font-semibold text-white">{service.latency}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-zinc-500 mb-1">Uptime</div>
                  <div className="text-sm font-semibold text-white">{service.uptime}</div>
                </div>
                <div className="w-24 h-1 bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${service.status === 'healthy' ? 'bg-emerald-500' : 'bg-amber-500'}`} 
                    style={{ width: service.uptime }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-3xl">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <Globe className="w-4 h-4 text-blue-500" /> Regional Availability
          </h3>
          <div className="space-y-4">
            {[
              { region: 'US East (N. Virginia)', status: 'Healthy', load: '42%' },
              { region: 'EU (Frankfurt)', status: 'Healthy', load: '28%' },
              { region: 'Asia Pacific (Tokyo)', status: 'Healthy', load: '15%' },
            ].map(r => (
              <div key={r.region} className="flex items-center justify-between">
                <span className="text-sm text-zinc-400">{r.region}</span>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-zinc-500">{r.load} load</span>
                  <span className="text-xs font-bold text-emerald-500 uppercase tracking-tighter">{r.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-3xl">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <Database className="w-4 h-4 text-purple-500" /> Database Performance
          </h3>
          <div className="space-y-4">
            {[
              { metric: 'Active Connections', value: '452 / 1000' },
              { metric: 'Read Latency (ms)', value: '12ms' },
              { metric: 'Write Latency (ms)', value: '45ms' },
            ].map(m => (
              <div key={m.metric} className="flex items-center justify-between">
                <span className="text-sm text-zinc-400">{m.metric}</span>
                <span className="text-sm font-semibold text-white">{m.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
