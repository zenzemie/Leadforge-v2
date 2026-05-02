"use client";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { 
  Users, 
  Send, 
  TrendingUp, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const stats = [
  {
    label: "Total Leads",
    value: "2,543",
    icon: Users,
    trend: "+12.5%",
    trendUp: true,
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    label: "Messages Sent",
    value: "12,240",
    icon: Send,
    trend: "+18.2%",
    trendUp: true,
    color: "text-purple-500",
    bg: "bg-purple-500/10"
  },
  {
    label: "Conversion Rate",
    value: "4.2%",
    icon: TrendingUp,
    trend: "-0.5%",
    trendUp: false,
    color: "text-orange-500",
    bg: "bg-orange-500/10"
  },
  {
    label: "Revenue Generated",
    value: "$42,500",
    icon: DollarSign,
    trend: "+24.3%",
    trendUp: true,
    color: "text-forge-gold",
    bg: "bg-forge-gold/10"
  },
];

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <Header title="Dashboard" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="premium-card rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-3 rounded-xl", stat.bg)}>
                <stat.icon className={cn("w-6 h-6", stat.color)} />
              </div>
              <div className={cn(
                "flex items-center gap-x-1 text-xs font-bold px-2 py-1 rounded-full",
                stat.trendUp ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"
              )}>
                {stat.trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.trend}
              </div>
            </div>
            <p className="text-zinc-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 premium-card rounded-2xl p-6 h-[400px] flex flex-col justify-center items-center text-zinc-500 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-forge-gold/5 to-transparent pointer-events-none" />
          <BarChart3 className="w-12 h-12 mb-4 opacity-20 text-forge-gold" />
          <p className="font-medium">Lead conversion chart will be rendered here.</p>
          <div className="mt-8 flex gap-x-4">
             <div className="flex items-center gap-x-2">
                <div className="w-3 h-3 rounded-full bg-forge-gold" />
                <span className="text-xs">Qualified</span>
             </div>
             <div className="flex items-center gap-x-2">
                <div className="w-3 h-3 rounded-full bg-zinc-700" />
                <span className="text-xs">Contacted</span>
             </div>
          </div>
        </div>
        <div className="premium-card rounded-2xl p-6">
          <h3 className="font-bold text-white mb-6 flex items-center justify-between">
            Recent Activity
            <span className="text-[10px] text-forge-gold border border-forge-gold/20 px-2 py-0.5 rounded-full bg-forge-gold/5">Live</span>
          </h3>
          <div className="space-y-6 text-zinc-400">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex gap-x-3 items-start">
                <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-forge-gold animate-pulse" />
                </div>
                <div>
                  <p className="text-sm text-white font-medium">New lead from Restaurants</p>
                  <p className="text-xs text-zinc-500">2 minutes ago</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-xs font-semibold text-zinc-400 hover:text-white transition border border-zinc-800 rounded-lg hover:bg-zinc-800/50">
            View All Activity
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
