'use client'

import React from 'react'
import { SEO_INDUSTRIES, SEO_LOCATIONS, type IndustrySlug, type LocationSlug } from '@/lib/seo/niche-pages'
import { generateOrganizationSchema, generateFAQSchema } from '@/lib/seo/schema'

interface NicheLandingPageProps {
  industrySlug: string
  locationSlug: string
}

// FAQ data for schema
const FAQ_DATA = [
  {
    question: 'How does LeadForge AI work?',
    answer: 'LeadForge AI uses advanced machine learning to identify high-quality leads, analyze their behavior, and engage them with personalized outreach across multiple channels - automatically.',
  },
  {
    question: 'How long does it take to see results?',
    answer: 'Most clients see their first qualified leads within 48 hours of activation. Significant pipeline growth typically occurs within 2-4 weeks.',
  },
  {
    question: 'Do I need technical skills to use LeadForge?',
    answer: 'No. LeadForge is designed to be fully automated. Our team handles the setup, and the AI does the heavy lifting.',
  },
  {
    question: 'What makes LeadForge different from other AI tools?',
    answer: 'Unlike generic AI tools, LeadForge is purpose-built for sales automation with psychological outreach capabilities, multi-channel sequencing, and industry-specific personalization.',
  },
]

export default function NicheLandingPage({ industrySlug, locationSlug }: NicheLandingPageProps) {
  // Get industry and location data
  const industry = SEO_INDUSTRIES[industrySlug as IndustrySlug]
  const location = SEO_LOCATIONS[locationSlug as LocationSlug]

  // Fallback for unknown params
  if (!industry || !location) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
          <p className="text-zinc-400">Please check the URL and try again.</p>
        </div>
      </div>
    )
  }

  // Generate JSON-LD schema
  const orgSchema = generateOrganizationSchema()
  const faqSchema = generateFAQSchema(FAQ_DATA)

  return (
    <>
      {/* JSON-LD Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            ...orgSchema,
            mainEntity: {
              '@type': 'WebPage',
              name: `AI Sales Automation for ${industry.name} in ${location.city}, ${location.state}`,
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="bg-[#050505] text-white min-h-screen font-sans selection:bg-zinc-800 selection:text-white">
        {/* Navigation */}
        <nav className="flex items-center justify-between px-6 py-6 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
              <span className="text-black font-bold">L</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">LeadForge AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#demo" className="hover:text-white transition-colors">Book a Demo</a>
          </div>
          <a 
            href="#pricing" 
            className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-full text-sm font-medium hover:bg-zinc-800 transition-all"
          >
            Get Started
          </a>
        </nav>

        {/* Hero Section */}
        <section className="relative py-24 px-6 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-white/[0.03] blur-[120px] rounded-full pointer-events-none" />
          
          <div className="max-w-5xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-forge-gold/10 border border-forge-gold/20 text-forge-gold text-sm mb-8">
              <span className="w-2 h-2 bg-forge-gold rounded-full animate-pulse" />
              AI-Powered Sales Automation for {location.city}
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-tight">
              {industry.useCase} in{' '}
              <span className="text-forge-gold">{location.city}, {location.state}</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-zinc-400 mb-10 max-w-3xl mx-auto leading-relaxed">
              {industry.valueProps[0]} Our AI engine finds and engages your ideal {industry.name.toLowerCase()} customers while you focus on what matters.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-all shadow-lg">
                Analyze My {industry.name} Business
              </button>
              <button className="px-8 py-4 bg-zinc-900 border border-zinc-800 rounded-xl hover:bg-zinc-800 transition-all">
                Watch Case Study
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex flex-wrap justify-center gap-8 text-sm text-zinc-500">
              <div className="flex items-center gap-2">
                <span className="text-forge-gold text-2xl font-bold">247+</span>
                <span>Businesses Automated</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-forge-gold text-2xl font-bold">$12M+</span>
                <span>Revenue Generated</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-forge-gold text-2xl font-bold">4.9★</span>
                <span>Client Rating</span>
              </div>
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section id="features" className="py-24 px-6 bg-zinc-950/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why {location.city} {industry.name.toLowerCase()} Businesses Are Losing Customers
              </h2>
              <p className="text-zinc-400 max-w-2xl mx-auto">
                The old way of capturing leads is broken. Here's what your competitors know that's costing you revenue:
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industry.painPoints.map((painPoint, index) => (
                <div 
                  key={index}
                  className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-forge-gold/30 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <p className="text-lg text-zinc-300">{painPoint}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-forge-gold/10 text-forge-gold border border-forge-gold/20 rounded-full">
                  The Solution
                </span>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  AI That Finds, Engages, and Converts {industry.name} Leads While You Sleep
                </h2>
                <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
                  LeadForge AI doesn't just capture leads—it identifies your ideal customers, analyzes their behavior, and engages them with personalized outreach across email, SMS, WhatsApp, and LinkedIn.
                </p>
                
                <ul className="space-y-4">
                  {industry.valueProps.map((prop, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-forge-green/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-forge-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-zinc-300">{prop}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stats Card */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-forge-gold/20 to-transparent rounded-3xl blur-2xl" />
                <div className="relative p-8 rounded-3xl bg-zinc-900 border border-zinc-800">
                  <div className="text-center mb-8">
                    <div className="text-6xl md:text-7xl font-bold text-forge-gold mb-2">
                      {industry.heroStat}
                    </div>
                    <div className="text-xl text-zinc-400">{industry.heroStatLabel}</div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 rounded-xl bg-black/40">
                      <span className="text-zinc-400">Leads Generated Daily</span>
                      <span className="font-bold text-white">50-100+</span>
                    </div>
                    <div className="flex justify-between items-center p-4 rounded-xl bg-black/40">
                      <span className="text-zinc-400">Response Time</span>
                      <span className="font-bold text-white">Instant</span>
                    </div>
                    <div className="flex justify-between items-center p-4 rounded-xl bg-black/40">
                      <span className="text-zinc-400">Channels Active</span>
                      <span className="font-bold text-white">Email, SMS, LinkedIn</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24 px-6 bg-zinc-950/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                How LeadForge Works for {location.city} {industry.name}
              </h2>
              <p className="text-zinc-400">Three simple steps to automated sales growth</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: '01',
                  title: 'AI Discovers',
                  description: `Our AI scans ${location.city} and identifies ${industry.name.toLowerCase()} businesses with the highest potential for your solution.`,
                },
                {
                  step: '02',
                  title: 'Personalized Outreach',
                  description: 'Every lead receives custom-tailored messaging based on their industry, company data, and recent activity.',
                },
                {
                  step: '03',
                  title: 'You Close Deals',
                  description: 'Qualified, pre-educated leads are routed directly to your calendar. Just show up and close.',
                },
              ].map((item, index) => (
                <div key={index} className="relative p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                  <div className="text-6xl font-bold text-forge-gold/20 mb-4">{item.step}</div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-zinc-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Investment in Your {location.city} Growth
              </h2>
              <p className="text-zinc-400">Plans scale with your ambition</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Starter */}
              <div className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 flex flex-col">
                <h3 className="text-xl font-bold mb-2">Starter</h3>
                <div className="text-4xl font-bold mb-6 text-white">$997 <span className="text-lg text-zinc-500 font-normal">setup</span></div>
                <ul className="space-y-3 mb-8 text-zinc-400 flex-1">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-forge-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    100 leads/month
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-forge-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Email outreach
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-forge-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Basic analytics
                  </li>
                </ul>
                <button className="w-full py-4 rounded-xl bg-zinc-800 text-white font-bold hover:bg-zinc-700 transition-all">
                  Get Started
                </button>
              </div>

              {/* Pro */}
              <div className="p-8 rounded-3xl bg-zinc-900 border-2 border-forge-gold relative flex flex-col transform md:-translate-y-4">
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-forge-gold text-black text-[10px] font-black uppercase px-3 py-1 rounded-full">
                  Most Popular
                </div>
                <h3 className="text-xl font-bold mb-2">Pro</h3>
                <div className="text-4xl font-bold mb-6 text-white">$1,997 <span className="text-lg text-zinc-500 font-normal">setup</span></div>
                <ul className="space-y-3 mb-8 text-zinc-300 flex-1">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-forge-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    500 leads/month
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-forge-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Multi-channel sequences
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-forge-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    LinkedIn + Email + SMS
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-forge-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    AI chatbot included
                  </li>
                </ul>
                <button className="w-full py-4 rounded-xl bg-white text-black font-bold hover:bg-zinc-200 transition-all">
                  Get Pro
                </button>
              </div>

              {/* Elite */}
              <div className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 flex flex-col">
                <h3 className="text-xl font-bold mb-2">Elite</h3>
                <div className="text-4xl font-bold mb-6 text-white">$4,997 <span className="text-lg text-zinc-500 font-normal">setup</span></div>
                <ul className="space-y-3 mb-8 text-zinc-400 flex-1">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-forge-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Unlimited leads
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-forge-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Voice AI assistant
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-forge-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    White-label option
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-forge-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Dedicated manager
                  </li>
                </ul>
                <button className="w-full py-4 rounded-xl bg-zinc-800 text-white font-bold hover:bg-zinc-700 transition-all">
                  Go Elite
                </button>
              </div>
            </div>

            <p className="text-center text-zinc-500 mt-8 text-sm">
              All plans include a 30-day money-back guarantee. No contracts.
            </p>
          </div>
        </section>

        {/* Demo Booking */}
        <section id="demo" className="py-24 px-6 bg-zinc-950/50">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              See LeadForge in Action for {location.city}
            </h2>
            <p className="text-zinc-400 mb-8">
              Book a 30-minute demo and discover how AI can transform your {industry.name.toLowerCase()} sales.
            </p>
            
            <div className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800">
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                {['9:00 AM EST', '11:00 AM EST', '2:00 PM EST'].map((time) => (
                  <button 
                    key={time}
                    className="py-4 px-6 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-medium transition-all"
                  >
                    {time}
                  </button>
                ))}
              </div>
              <button className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-all">
                Book My Demo Now
              </button>
              <p className="text-zinc-500 text-sm mt-4">
                Free 30-minute consultation. No commitment.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-zinc-900">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-black font-bold">L</span>
              </div>
              <span className="text-lg font-bold">LeadForge AI</span>
            </div>
            <p className="text-zinc-600 text-sm">
              © 2024 LeadForge AI. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-zinc-500">
              <a href="/privacy" className="hover:text-white transition-colors">Privacy</a>
              <a href="/terms" className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
