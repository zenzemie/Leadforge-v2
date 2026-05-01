"use client";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { motion } from "framer-motion";
import { 
  Plus, 
  ExternalLink, 
  Settings2, 
  BarChart3, 
  Eye,
  Globe,
  Layers,
  Sparkles
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const funnels = [
  {
    id: "1",
    name: "Luxury Hotel Concierge",
    industry: "Hotels",
    status: "Published",
    visits: "1,240",
    conversions: "8.4%",
    image: "/assets/hotel-hero.png",
    path: "/funnels/hotels"
  },
  {
    id: "2",
    name: "7-Figure Restaurant Machine",
    industry: "Restaurants",
    status: "Published",
    visits: "2,850",
    conversions: "12.2%",
    image: "/assets/restaurant-hero.png",
    path: "/funnels/restaurants"
  },
  {
    id: "3",
    name: "E-com Revenue Recovery",
    industry: "E-commerce",
    status: "Draft",
    visits: "0",
    conversions: "0%",
    image: "/assets/ecommerce-hero.png",
    path: "/funnels/ecommerce"
  }
];

export default function FunnelManagementPage() {
  return (
    <DashboardLayout>
      <Header title="Funnel Builder" />

      <div className="flex flex-col gap-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatMiniCard label="Active Funnels" value="2" icon={Layers} />
          <StatMiniCard label="Total Visits" value="4,090" icon={Eye} />
          <StatMiniCard label="Avg. Conversion" value="10.3%" icon={BarChart3} />
          <StatMiniCard label="AI Optimized" value="85%" icon={Sparkles} />
        </div>

        {/* Funnel List */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Globe className="w-5 h-5 text-forge-gold" />
              Live Funnels
            </h3>
            <button className="flex items-center gap-x-2 bg-forge-gold hover:bg-forge-gold-light px-4 py-2 rounded-xl text-sm font-bold text-black transition shadow-gold-glow">
              <Plus className="w-4 h-4" />
              Build New Funnel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {funnels.map((funnel) => (
              <motion.div 
                key={funnel.id}
                whileHover={{ y: -5 }}
                className="premium-card rounded-3xl overflow-hidden group border border-white/5 hover:border-forge-gold/30 transition-all duration-300"
              >
                {/* Preview Image */}
                <div className="relative h-48 w-full overflow-hidden">
                  <Image 
                    src={funnel.image} 
                    alt={funnel.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className={cn(
                      "text-[10px] font-black uppercase px-2 py-1 rounded-md border backdrop-blur-md",
                      funnel.status === 'Published' ? "text-emerald-500 border-emerald-500/20 bg-emerald-500/10" : "text-zinc-400 border-zinc-400/20 bg-zinc-400/10"
                    )}>
                      {funnel.status}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-[10px] font-bold text-forge-gold uppercase tracking-widest mb-1">{funnel.industry}</p>
                  <h4 className="text-lg font-bold text-white mb-4">{funnel.name}</h4>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
                       <p className="text-[10px] text-zinc-500 font-medium mb-0.5">Visits</p>
                       <p className="text-white font-bold">{funnel.visits}</p>
                    </div>
                    <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
                       <p className="text-[10px] text-zinc-500 font-medium mb-0.5">Conv.</p>
                       <p className="text-emerald-500 font-bold">{funnel.conversions}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link 
                      href={funnel.path} 
                      target="_blank"
                      className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-2.5 rounded-xl text-sm transition"
                    >
                      <Eye className="w-4 h-4" />
                      Preview
                    </Link>
                    <button className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-400 hover:text-white rounded-xl transition">
                      <Settings2 className="w-5 h-5" />
                    </button>
                    <button className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-400 hover:text-white rounded-xl transition">
                      <BarChart3 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Empty State / Create Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="rounded-3xl border-2 border-dashed border-white/5 hover:border-forge-gold/30 flex flex-col items-center justify-center p-8 text-center group cursor-pointer transition-all min-h-[400px]"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4 group-hover:bg-forge-gold/10 transition-colors">
                <Plus className="w-8 h-8 text-zinc-500 group-hover:text-forge-gold" />
              </div>
              <h4 className="text-white font-bold mb-2">Create Industry Funnel</h4>
              <p className="text-sm text-zinc-500 max-w-[200px]">Launch a new AI-optimized landing page in seconds.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function StatMiniCard({ label, value, icon: Icon }: any) {
  return (
    <div className="premium-card rounded-2xl p-5 flex items-center gap-4">
      <div className="p-3 rounded-xl bg-forge-gold/10 border border-forge-gold/20 text-forge-gold">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-0.5">{label}</p>
        <p className="text-xl font-black text-white">{value}</p>
      </div>
    </div>
  );
}
