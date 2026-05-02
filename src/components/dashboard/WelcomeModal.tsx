"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Rocket, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export const WelcomeModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasSeenWelcome = localStorage.getItem('hasSeenWelcome');
    if (!hasSeenWelcome) {
      const timer = setTimeout(() => setIsOpen(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('hasSeenWelcome', 'true');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          >
            <button 
              onClick={handleClose}
              className="absolute top-6 right-6 p-2 text-zinc-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 md:p-12">
              <div className="w-16 h-16 bg-indigo-500/20 rounded-2xl flex items-center justify-center mb-8">
                <Rocket className="w-8 h-8 text-indigo-500" />
              </div>

              <h2 className="text-3xl font-bold text-white mb-4">
                Welcome to the Future of Sales
              </h2>
              <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
                LeadForge AI is now active and ready to build your multi-million dollar sales machine. We've prepared a custom Success Roadmap to help you hit $50k/month.
              </p>

              <div className="space-y-4 mb-10">
                <div className="flex gap-x-4">
                  <div className="mt-1 p-1 bg-emerald-500/20 rounded-md text-emerald-500">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Quick Wins Ready</h4>
                    <p className="text-sm text-zinc-500">Your first 5 objectives are waiting in the dashboard.</p>
                  </div>
                </div>
                <div className="flex gap-x-4">
                  <div className="mt-1 p-1 bg-blue-500/20 rounded-md text-blue-500">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Auto-Pilot Active</h4>
                    <p className="text-sm text-zinc-500">The Discovery Engine is warming up your target market.</p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleClose}
                className="w-full py-4 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-x-2 hover:bg-zinc-200 transition-all group"
              >
                Let's Start Building
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="px-8 py-4 bg-zinc-950 border-t border-zinc-800 flex items-center justify-center gap-x-6">
              <div className="flex items-center gap-x-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-500">System Live</span>
              </div>
              <div className="flex items-center gap-x-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-500">AI Processing</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
