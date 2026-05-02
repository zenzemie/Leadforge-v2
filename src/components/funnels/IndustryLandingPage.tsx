"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface TemplateProps {
  title: string;
  subtitle: string;
  ctaText: string;
  heroImage: string;
  features: string[];
}

export function IndustryLandingPage({ title, subtitle, ctaText, heroImage, features }: TemplateProps) {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <Image 
            src={heroImage} 
            alt={title} 
            fill 
            className="object-cover opacity-40 grayscale hover:grayscale-0 transition-all duration-1000"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/60 via-[#050505]/80 to-[#050505]" />
        </div>

        <div className="relative z-10 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter">
              {title.split(' ').map((word, i) => (
                <span key={i} className={cn(i === 0 ? "text-white" : "gold-text-gradient")}>
                  {word}{' '}
                </span>
              ))}
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              {subtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-8 py-4 rounded-full bg-forge-gold text-black font-bold text-lg hover:bg-forge-gold-light transition-all shadow-gold-glow w-full sm:w-auto">
                {ctaText}
              </button>
              <button className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 transition-all w-full sm:w-auto backdrop-blur-sm">
                Watch Demo
              </button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-forge-gold/50">
           <div className="w-1 h-12 rounded-full bg-gradient-to-b from-forge-gold to-transparent" />
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Engineered for Dominance</h2>
          <p className="text-zinc-500">Every feature is optimized for high-ticket conversion.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="premium-card rounded-3xl p-8 group hover:border-forge-gold"
            >
              <div className="w-12 h-12 rounded-xl bg-forge-gold/10 border border-forge-gold/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-forge-gold font-bold">0{index + 1}</span>
              </div>
              <p className="text-lg font-bold text-white group-hover:text-forge-gold transition-colors">
                {feature}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
