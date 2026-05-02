"use client";

import { cn } from "@/lib/utils";
import { BadgeCheck, Globe, Mail, MoreHorizontal, Phone } from "lucide-react";

export interface Lead {
  id: string;
  name: string;
  company: string;
  industry: string;
  status: "new" | "contacted" | "qualified" | "closed";
  email: string;
  phone?: string;
  website?: string;
  score: number;
}

export function LeadCard({ lead, onViewProfile }: { lead: Lead, onViewProfile: (lead: Lead) => void }) {
  const statusColors = {
    new: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    contacted: "bg-purple-500/10 text-purple-500 border-purple-500/20",
    qualified: "bg-forge-gold/10 text-forge-gold border-forge-gold/20",
    closed: "bg-zinc-500/10 text-zinc-500 border-zinc-500/20",
  };

  return (
    <div className="premium-card rounded-2xl p-5 flex flex-col gap-4 group">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-x-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 flex items-center justify-center font-bold text-lg text-white group-hover:border-forge-gold transition-colors">
            {lead.company[0]}
          </div>
          <div>
            <h3 className="font-semibold text-white group-hover:text-forge-gold transition-colors">{lead.company}</h3>
            <p className="text-xs text-zinc-500">{lead.industry}</p>
          </div>
        </div>
        <button className="text-zinc-500 hover:text-white transition">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-x-2">
        <div className={cn("px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border", statusColors[lead.status])}>
          {lead.status}
        </div>
        <div className="px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-forge-gold/10 text-forge-gold border border-forge-gold/20 flex items-center gap-x-1 shadow-gold-glow">
          <BadgeCheck className="w-3 h-3" />
          Score: {lead.score}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-x-2 text-sm text-zinc-400">
          <Mail className="w-4 h-4" />
          <span className="truncate">{lead.email}</span>
        </div>
        {lead.phone && (
          <div className="flex items-center gap-x-2 text-sm text-zinc-400">
            <Phone className="w-4 h-4" />
            <span>{lead.phone}</span>
          </div>
        )}
        {lead.website && (
          <div className="flex items-center gap-x-2 text-sm text-zinc-400">
            <Globe className="w-4 h-4" />
            <span className="truncate">{lead.website}</span>
          </div>
        )}
      </div>

      <div className="mt-2 flex gap-x-2">
        <button 
          onClick={() => onViewProfile(lead)}
          className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white text-xs py-2.5 rounded-xl font-semibold transition"
        >
          View Profile
        </button>
        <button className="flex-1 bg-forge-gold hover:bg-forge-gold-light text-black text-xs py-2.5 rounded-xl font-bold transition">
          Reach Out
        </button>
      </div>
    </div>
  );
}
