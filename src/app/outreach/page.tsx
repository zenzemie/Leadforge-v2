"use client";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { 
  Rocket, 
  Mail, 
  MessageSquare, 
  Zap, 
  Plus,
  Play,
  Pause,
  BarChart2
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const campaigns = [
  {
    id: "1",
    name: "Restaurant Growth Blitz",
    status: "active",
    type: "Multi-channel",
    leads: 450,
    conversion: "12.4%",
    color: "bg-emerald-500"
  },
  {
    id: "2",
    name: "Hotel Booking Recovery",
    status: "paused",
    type: "Email + SMS",
    leads: 280,
    conversion: "8.2%",
    color: "bg-blue-500"
  },
  {
    id: "3",
    name: "E-com Cart Abandonment",
    status: "active",
    type: "AI Conversational",
    leads: 1240,
    conversion: "15.7%",
    color: "bg-forge-gold"
  }
];

export default function OutreachPage() {
  return (
    <DashboardLayout>
      <Header title="Campaign Builder" />

      <div className="flex flex-col gap-8">
        {/* Templates Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-white">Industry Templates</h3>
            <button className="text-xs font-semibold text-forge-gold hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             <TemplateCard 
                title="Restaurant Accelerator" 
                description="Automated table turnover and review management."
                icon={Rocket}
                color="text-emerald-500"
             />
             <TemplateCard 
                title="Hotel Luxury Suite" 
                description="High-end booking recovery and guest concierge."
                icon={Zap}
                color="text-blue-500"
             />
             <TemplateCard 
                title="E-commerce Engine" 
                description="Conversion-focused recovery and behavioral AI."
                icon={MessageSquare}
                color="text-forge-gold"
             />
          </div>
        </div>

        {/* Active Campaigns */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-white">My Campaigns</h3>
            <button className="flex items-center gap-x-2 bg-forge-gold hover:bg-forge-gold-light px-4 py-2 rounded-xl text-sm font-bold text-black transition shadow-gold-glow">
              <Plus className="w-4 h-4" />
              New Campaign
            </button>
          </div>
          <div className="space-y-4">
            {campaigns.map((campaign) => (
              <div key={campaign.id} className="premium-card rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-x-4">
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-white", campaign.color)}>
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">{campaign.name}</h4>
                    <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest">{campaign.type}</p>
                  </div>
                </div>

                <div className="flex items-center gap-x-12">
                   <div className="text-center">
                      <p className="text-xs text-zinc-500 font-medium mb-1">Leads</p>
                      <p className="text-white font-bold">{campaign.leads}</p>
                   </div>
                   <div className="text-center">
                      <p className="text-xs text-zinc-500 font-medium mb-1">Conv.</p>
                      <p className="text-emerald-500 font-bold">{campaign.conversion}</p>
                   </div>
                   <div className="text-center">
                      <p className="text-xs text-zinc-500 font-medium mb-1">Status</p>
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border",
                        campaign.status === 'active' ? "text-emerald-500 border-emerald-500/20 bg-emerald-500/5" : "text-zinc-500 border-zinc-500/20 bg-zinc-500/5"
                      )}>
                        {campaign.status}
                      </span>
                   </div>
                </div>

                <div className="flex items-center gap-x-3">
                   <button className="p-3 rounded-xl bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-white transition">
                      <BarChart2 className="w-5 h-5" />
                   </button>
                   <button className="p-3 rounded-xl bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-white transition">
                      {campaign.status === 'active' ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                   </button>
                   <button className="px-6 py-3 rounded-xl bg-white text-black font-bold text-sm hover:bg-zinc-200 transition">
                      Edit Flow
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function TemplateCard({ title, description, icon: Icon, color }: any) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="premium-card rounded-2xl p-6 cursor-pointer group"
    >
      <div className={cn("w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4 transition-colors group-hover:border-forge-gold", color)}>
        <Icon className="w-5 h-5" />
      </div>
      <h4 className="font-bold text-white mb-2 group-hover:text-forge-gold transition-colors">{title}</h4>
      <p className="text-sm text-zinc-500 leading-relaxed">{description}</p>
    </motion.div>
  );
}
