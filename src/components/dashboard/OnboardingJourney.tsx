"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Clock, Rocket, Target, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { industryRoadmaps, quickWinsChecklist, IndustryRoadmap } from '@/config/onboarding';

interface OnboardingJourneyProps {
  industry?: string;
  completedSteps?: string[];
}

export const OnboardingJourney: React.FC<OnboardingJourneyProps> = ({ 
  industry = 'restaurants', 
  completedSteps = [] 
}) => {
  const roadmap = industryRoadmaps[industry.toLowerCase()] || industryRoadmaps['restaurants'];

  return (
    <div className="space-y-8">
      {/* Quick Wins Section */}
      <section>
        <div className="flex items-center gap-x-2 mb-4">
          <Zap className="w-5 h-5 text-amber-500" />
          <h3 className="text-lg font-bold text-white">48-Hour Quick Wins</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickWinsChecklist.map((win, index) => {
            const isCompleted = completedSteps.includes(win.id);
            return (
              <motion.div
                key={win.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "p-4 rounded-xl border transition-all",
                  isCompleted 
                    ? "bg-emerald-500/5 border-emerald-500/20" 
                    : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700"
                )}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className={cn(
                    "p-2 rounded-lg",
                    isCompleted ? "bg-emerald-500/20 text-emerald-500" : "bg-zinc-800 text-zinc-400"
                  )}>
                    {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                  </div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-zinc-500">
                    {win.timeframe}
                  </span>
                </div>
                <h4 className={cn(
                  "text-sm font-bold mb-1",
                  isCompleted ? "text-emerald-400" : "text-white"
                )}>
                  {win.title}
                </h4>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  {win.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Success Roadmap Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-x-2">
            <Target className="w-5 h-5 text-indigo-500" />
            <h3 className="text-lg font-bold text-white">30-Day Success Roadmap: {roadmap.industry}</h3>
          </div>
          <div className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
            <span className="text-xs font-bold text-indigo-400">{roadmap.goal}</span>
          </div>
        </div>

        <div className="relative">
          {/* Progress Line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-zinc-800" />

          <div className="space-y-8">
            {roadmap.phases.map((phase, index) => (
              <motion.div
                key={phase.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + (index * 0.1) }}
                className="relative pl-14"
              >
                {/* Milestone Dot */}
                <div className={cn(
                  "absolute left-0 top-0 w-12 h-12 rounded-xl border flex items-center justify-center z-10",
                  index === 0 
                    ? "bg-indigo-500 border-indigo-400 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]" 
                    : "bg-zinc-900 border-zinc-800 text-zinc-500"
                )}>
                  {index === 0 ? <Rocket className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                </div>

                <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl p-6 hover:border-zinc-700/50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
                      Phase {index + 1}: {phase.days}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{phase.title}</h4>
                  <p className="text-sm text-zinc-400 mb-4 leading-relaxed">
                    {phase.description}
                  </p>
                  <div className="flex items-center gap-x-2 p-3 bg-zinc-800/30 rounded-xl border border-zinc-700/30">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs font-medium text-zinc-300">
                      <span className="text-zinc-500">Goal:</span> {phase.goal}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
