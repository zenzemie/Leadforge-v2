"use client";

import { Lead, LeadCard } from "./LeadCard";
import { Search, Filter, Plus } from "lucide-react";
import { useState } from "react";
import { LeadDetail } from "./LeadDetail";

const MOCK_LEADS: Lead[] = [
  {
    id: "1",
    name: "John Smith",
    company: "Green Terrace",
    industry: "Restaurants",
    status: "new",
    email: "contact@greenterrace.com",
    score: 92,
    website: "greenterrace.com"
  },
  {
    id: "2",
    name: "Sarah Jones",
    company: "Ocean View Hotel",
    industry: "Hotels",
    status: "qualified",
    email: "manager@oceanview.resort",
    score: 88,
    website: "oceanview.resort"
  },
  {
    id: "3",
    name: "Mike Miller",
    company: "TechGear Shop",
    industry: "E-commerce",
    status: "contacted",
    email: "mike@techgear.io",
    score: 75,
    website: "techgear.io"
  },
  {
    id: "4",
    name: "Dr. Elena",
    company: "Wellness Clinic",
    industry: "Healthcare",
    status: "new",
    email: "admin@wellness.clinic",
    score: 95,
    website: "wellness.clinic"
  },
];

export function LeadList() {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const handleViewProfile = (lead: Lead) => {
    setSelectedLead(lead);
    setIsDetailOpen(true);
  };

  return (
    <div className="space-y-6">
      <LeadDetail 
        lead={selectedLead} 
        isOpen={isDetailOpen} 
        onClose={() => setIsDetailOpen(false)} 
      />
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search leads..." 
            className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-emerald-500 transition"
          />
        </div>
        <div className="flex items-center gap-x-2">
          <button className="flex items-center gap-x-2 bg-[#0a0a0a] border border-[#1a1a1a] px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-300 hover:text-white transition">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="flex items-center gap-x-2 bg-emerald-500 hover:bg-emerald-600 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition">
            <Plus className="w-4 h-4" />
            Add Lead
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_LEADS.map((lead) => (
          <LeadCard key={lead.id} lead={lead} onViewProfile={handleViewProfile} />
        ))}
      </div>
    </div>
  );
}
