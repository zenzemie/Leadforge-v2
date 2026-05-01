"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Mail, Phone, Globe, Briefcase, Zap, Shield, TrendingUp } from "lucide-react";
import { Lead } from "./LeadCard";
import { cn } from "@/lib/utils";

interface LeadDetailProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
}

export function LeadDetail({ lead, isOpen, onClose }: LeadDetailProps) {
  if (!lead) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-xl bg-[#0a0a0a] border-l border-white/5 z-[101] overflow-y-auto p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-forge-gold to-forge-gold-dark flex items-center justify-center text-2xl font-black text-black">
                  {lead.company[0]}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{lead.company}</h2>
                  <p className="text-forge-gold font-medium">{lead.industry}</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/5 text-zinc-500 hover:text-white transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-8">
              {/* Score breakdown */}
              <div className="premium-card rounded-3xl p-6 border border-forge-gold/20">
                <div className="flex items-center justify-between mb-4">
                   <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500">AI Quality Score</h3>
                   <span className="text-3xl font-black text-emerald-500">{lead.score}</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${lead.score}%` }}
                    className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4 mt-6">
                   <ScoreFactor label="Revenue" score="High" icon={TrendingUp} />
                   <ScoreFactor label="Tech Gap" score="Critical" icon={Zap} />
                   <ScoreFactor label="Reputation" score="Weak" icon={Shield} />
                </div>
              </div>

              {/* Contact Info */}
              <section>
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">Decision Maker</h3>
                <div className="space-y-4">
                  <ContactItem icon={Briefcase} label="Name" value={lead.name} />
                  <ContactItem icon={Mail} label="Email" value={lead.email} />
                  {lead.phone && <ContactItem icon={Phone} label="Phone" value={lead.phone} />}
                  {lead.website && <ContactItem icon={Globe} label="Website" value={lead.website} isLink />}
                </div>
              </section>

              {/* Tech Stack Analysis */}
              <section>
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">Technology Audit</h3>
                <div className="flex flex-wrap gap-2">
                  <TechTag label="WordPress 5.8 (Outdated)" status="alert" />
                  <TechTag label="No FB Pixel" status="missing" />
                  <TechTag label="Google Analytics" status="found" />
                  <TechTag label="Slow Load Time (4.2s)" status="alert" />
                  <TechTag label="No CRM detected" status="missing" />
                </div>
              </section>

              {/* Psychological Pain Points */}
              <section>
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">Pain Points Identified</h3>
                <div className="space-y-3">
                   <PainPoint text="High customer acquisition cost due to lack of retargeting." />
                   <PainPoint text="Losing ~15% of revenue to manual booking no-shows." />
                   <PainPoint text="Minimal social proof on high-traffic pages." />
                </div>
              </section>

              {/* Actions */}
              <div className="flex gap-4 pt-8 border-t border-white/5">
                <button className="flex-1 px-6 py-4 rounded-2xl bg-forge-gold text-black font-black hover:bg-forge-gold-light transition shadow-gold-glow">
                  Execute Outreach
                </button>
                <button className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition">
                  Export JSON
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function ContactItem({ icon: Icon, label, value, isLink }: any) {
  return (
    <div className="flex items-center gap-4 group">
      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-zinc-500 group-hover:text-forge-gold transition-colors">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">{label}</p>
        {isLink ? (
          <a href={`https://${value}`} target="_blank" className="text-white font-medium hover:text-forge-gold flex items-center gap-1 transition-colors">
            {value} <ExternalLink className="w-3 h-3" />
          </a>
        ) : (
          <p className="text-white font-medium">{value}</p>
        )}
      </div>
    </div>
  );
}

function ScoreFactor({ label, score, icon: Icon }: any) {
  return (
    <div className="text-center">
      <div className="w-full aspect-square rounded-2xl bg-white/5 flex items-center justify-center mb-2">
         <Icon className="w-6 h-6 text-forge-gold/50" />
      </div>
      <p className="text-[10px] text-zinc-500 font-bold mb-0.5">{label}</p>
      <p className="text-xs text-white font-bold">{score}</p>
    </div>
  );
}

function TechTag({ label, status }: any) {
  const colors = {
    alert: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    missing: "text-rose-500 bg-rose-500/10 border-rose-500/20",
    found: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
  };
  return (
    <span className={cn("px-3 py-1.5 rounded-lg text-xs font-bold border", colors[status as keyof typeof colors])}>
      {label}
    </span>
  );
}

function PainPoint({ text }: { text: string }) {
  return (
    <div className="flex gap-3 p-4 rounded-2xl bg-white/5 border border-white/5">
      <div className="w-5 h-5 rounded-full bg-rose-500/20 flex items-center justify-center mt-0.5">
        <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
      </div>
      <p className="text-sm text-zinc-300 leading-relaxed">{text}</p>
    </div>
  );
}
