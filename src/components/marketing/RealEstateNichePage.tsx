'use client'

import React, { useState } from 'react'
import { 
  getRealEstateMarket, 
  realEstateFAQ, 
  type RealEstateMarket 
} from '@/lib/seo/real-estate-content'
import { generateOrganizationSchema, generateFAQSchema } from '@/lib/seo/schema'

interface RealEstateNichePageProps {
  locationSlug: string
}

// Star rating component
const StarRating = () => (
  <div className="flex gap-1 text-forge-gold">
    {[1, 2, 3, 4, 5].map((i) => (
      <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ))}
  </div>
)

export default function RealEstateNichePage({ locationSlug }: RealEstateNichePageProps) {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const market = getRealEstateMarket(locationSlug)
  
  if (!market) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Coming Soon</h1>
          <p className="text-zinc-400">Real Estate AI for {locationSlug} is launching soon.</p>
        </div>
      </div>
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      alert('Thanks! We\'ll be in touch within 24 hours.')
    }, 1500)
  }

  // Schema markup
  const orgSchema = generateOrganizationSchema()
  const faqSchema = generateFAQSchema(realEstateFAQ)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            ...orgSchema,
            mainEntity: {
              '@type': 'WebPage',
              name: `AI Sales Automation for Real Estate in ${market.city}`,
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="bg-[#050505] text-white min-h-screen">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 glass-effect">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-lg">L</span>
              </div>
              <span className="text-xl font-bold">LeadForge AI</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-zinc-400 hover:text-white transition-colors">Features</a>
              <a href="#proof" className="text-sm text-zinc-400 hover:text-white transition-colors">Results</a>
              <a href="#pricing" className="text-sm text-zinc-400 hover:text-white transition-colors">Pricing</a>
            </div>
            <a 
              href="#demo" 
              className="px-5 py-2.5 bg-white text-black text-sm font-bold rounded-full hover:bg-zinc-200 transition-all"
            >
              Get Early Access
            </a>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-forge-gold/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-forge-gold/10 rounded-full blur-[100px]" />
          </div>
          
          <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center relative z-10">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-forge-gold/10 border border-forge-gold/30 text-forge-gold text-sm mb-8">
                <span className="w-2 h-2 bg-forge-gold rounded-full animate-pulse" />
                #1 AI Platform for {market.city} Real Estate
              </div>
              
              <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[0.9] tracking-tight">
                {market.heroHeadline.split('\n').map((line, i) => (
                  <span key={i}>
                    {i === 1 && <span className="text-forge-gold">}</span>}
                    <br />
                  </span>
                ))}
                <span className="text-forge-gold">{market.heroHeadline.split('\n')[0]}</span>
              </h1>
              
              <p className="text-xl text-zinc-400 mb-10 max-w-xl leading-relaxed">
                {market.heroSubheadline}
              </p>
              
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your professional email"
                  required
                  className="flex-1 px-6 py-4 bg-zinc-900 border border-zinc-800 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:border-forge-gold/50 transition-colors"
                />
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? '...' : 'Start Free Trial'}
                </button>
              </form>
              
              <div className="mt-8 flex items-center gap-4">
                <StarRating />
                <span className="text-zinc-500 text-sm">247 agents generating leads on autopilot</span>
              </div>
            </div>

            {/* Right - Market Stats */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-forge-gold/20 to-transparent rounded-3xl blur-2xl opacity-50" />
              <div className="relative p-8 rounded-3xl bg-zinc-900/80 border border-zinc-800 backdrop-blur-xl">
                <div className="text-center mb-8">
                  <div className="text-sm uppercase tracking-widest text-zinc-500 mb-2">{market.city} Market</div>
                  <div className="text-5xl font-black text-forge-gold">${(parseFloat(market.marketStats.yearlyVolume.replace('$', '').replace('B', '')) * 1000).toFixed(0)}B</div>
                  <div className="text-zinc-500">Yearly Transaction Volume</div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Median Price', value: market.marketStats.medianPrice },
                    { label: 'Avg Commission', value: market.marketStats.avgCommission },
                    { label: 'Online Leads', value: market.marketStats.leadSource },
                    { label: 'AI Advantage', value: '+340%' },
                  ].map((stat, i) => (
                    <div key={i} className="p-4 rounded-xl bg-black/40 border border-zinc-800">
                      <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                      <div className="text-xs text-zinc-500 uppercase">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pain Points */}
        <section id="features" className="py-24 bg-zinc-950/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Why Top {market.city} Agents Are <span className="text-forge-gold">Switching to AI</span>
              </h2>
              <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
                The old way of lead follow-up is costing you deals. Here's what you're losing:
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {market.painPoints.map((pain, index) => (
                <div 
                  key={index}
                  className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-red-500/30 transition-all group"
                >
                  <div className="text-4xl mb-6">{pain.icon}</div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-red-400 transition-colors">
                    {pain.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed">{pain.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Value Props */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-forge-gold/10 text-forge-gold border border-forge-gold/20 rounded-full">
                  The Solution
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  AI That Works While You Close Deals
                </h2>
                <p className="text-xl text-zinc-400 mb-10 leading-relaxed">
                  LeadForge AI doesn't replace you—it amplifies you. Handle twice the volume with half the effort.
                </p>
                
                <ul className="space-y-5">
                  {market.valueProps.map((prop, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-forge-green/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-5 h-5 text-forge-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-lg text-zinc-200">{prop}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Neighborhood Coverage */}
              <div className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800">
                <h3 className="text-xl font-bold mb-6">We Cover All of {market.city}</h3>
                <div className="flex flex-wrap gap-3">
                  {market.neighborhoods.map((hood, i) => (
                    <span 
                      key={i}
                      className="px-4 py-2 rounded-full bg-zinc-800 text-sm text-zinc-300 border border-zinc-700"
                    >
                      {hood}
                    </span>
                  ))}
                  <span className="px-4 py-2 rounded-full bg-forge-gold/10 text-sm text-forge-gold border border-forge-gold/30">
                    + More
                  </span>
                </div>
                
                <div className="mt-8 p-6 rounded-xl bg-black/40 border border-zinc-800">
                  <div className="text-sm text-zinc-500 mb-2">Response Time Guarantee</div>
                  <div className="text-4xl font-black text-forge-gold">90 sec</div>
                  <div className="text-sm text-zinc-500">Average time to first AI response</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section id="proof" className="py-24 bg-forge-gold text-black overflow-hidden relative">
          <div className="absolute top-0 right-0 opacity-10 text-[20rem] font-black leading-none -mr-40 -mt-20">
            ROI
          </div>
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <blockquote className="text-4xl md:text-5xl font-black leading-tight">
                  "{market.localProof.quote.split('"')[1]}"
                </blockquote>
              </div>
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-20 h-20 rounded-full bg-black/20 flex items-center justify-center text-4xl">
                    👤
                  </div>
                  <div>
                    <div className="font-bold text-2xl text-black">{market.localProof.agent}</div>
                    <div className="text-black/60 uppercase tracking-widest text-sm">
                      Top Producer, {market.localProof.location}
                    </div>
                  </div>
                </div>
                <div className="p-6 rounded-xl bg-black/10 backdrop-blur">
                  <div className="text-3xl font-bold text-black mb-1">{market.localProof.stats}</div>
                  <div className="text-black/60">Verified LeadForge User</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                How It Works in 3 Steps
              </h2>
              <p className="text-xl text-zinc-400">Up and running in under 15 minutes</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: '01',
                  title: 'Connect Your Leads',
                  description: 'Import existing leads or let our AI discover high-intent buyers in your target neighborhoods.',
                },
                {
                  step: '02',
                  title: 'AI Goes to Work',
                  description: 'Our AI engages every lead instantly with personalized messaging and qualifies them 24/7.',
                },
                {
                  step: '03',
                  title: 'You Book Showings',
                  description: 'Hot leads get routed to your calendar. Warm leads enter nurture sequences. You focus on closing.',
                },
              ].map((item, i) => (
                <div key={i} className="relative p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                  <div className="text-7xl font-black text-forge-gold/10 mb-4">{item.step}</div>
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24 bg-zinc-950/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Plans That Scale With Your Ambition
              </h2>
              <p className="text-xl text-zinc-400">Start free. Scale as you grow.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Starter */}
              <div className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 flex flex-col">
                <h3 className="text-xl font-bold mb-2">Starter</h3>
                <div className="text-4xl font-bold mb-6">$997<span className="text-lg text-zinc-500 font-normal">/setup</span></div>
                <ul className="space-y-4 mb-8 text-zinc-400 flex-1">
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
                    Email automation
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
                <div className="text-4xl font-bold mb-6">$1,997<span className="text-lg text-zinc-500 font-normal">/setup</span></div>
                <ul className="space-y-4 mb-8 text-zinc-300 flex-1">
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
                    SMS + Email + Phone
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-forge-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    CRM integration
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-forge-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Priority support
                  </li>
                </ul>
                <button className="w-full py-4 rounded-xl bg-white text-black font-bold hover:bg-zinc-200 transition-all">
                  Get Pro
                </button>
              </div>

              {/* Elite */}
              <div className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 flex flex-col">
                <h3 className="text-xl font-bold mb-2">Elite</h3>
                <div className="text-4xl font-bold mb-6">$4,997<span className="text-lg text-zinc-500 font-normal">/setup</span></div>
                <ul className="space-y-4 mb-8 text-zinc-400 flex-1">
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
                    Dedicated account manager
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
                    Custom AI training
                  </li>
                </ul>
                <button className="w-full py-4 rounded-xl bg-zinc-800 text-white font-bold hover:bg-zinc-700 transition-all">
                  Go Elite
                </button>
              </div>
            </div>

            <p className="text-center text-zinc-500 mt-8 text-sm">
              30-day money-back guarantee. No long-term contracts.
            </p>
          </div>
        </section>

        {/* Demo Booking */}
        <section id="demo" className="py-24">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              See LeadForge for {market.city} Real Estate
            </h2>
            <p className="text-xl text-zinc-400 mb-10">
              Book a 30-minute demo and see how AI can transform your real estate business.
            </p>
            
            <div className="p-10 rounded-3xl bg-zinc-900/50 border border-zinc-800">
              <div className="grid grid-cols-3 gap-4 mb-8">
                {['9:00 AM EST', '11:00 AM EST', '2:00 PM EST'].map((time) => (
                  <button 
                    key={time}
                    className="py-4 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-medium transition-all text-sm"
                  >
                    {time}
                  </button>
                ))}
              </div>
              <button className="w-full py-5 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-all text-lg">
                Book My Demo Now
              </button>
              <p className="text-zinc-500 text-sm mt-4">
                Free 30-minute consultation. No commitment required.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 bg-zinc-950/50">
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Frequently Asked Questions
            </h2>
            
            <div className="space-y-6">
              {realEstateFAQ.map((faq, index) => (
                <details 
                  key={index}
                  className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 group"
                >
                  <summary className="font-bold text-lg cursor-pointer list-none flex items-center justify-between">
                    <span>{faq.question}</span>
                    <svg className="w-5 h-5 text-zinc-500 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <p className="mt-4 text-zinc-400 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-zinc-900">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-lg">L</span>
              </div>
              <span className="text-xl font-bold">LeadForge AI</span>
            </div>
            <div className="flex gap-8 text-sm text-zinc-500">
              <a href="/privacy" className="hover:text-white transition-colors">Privacy</a>
              <a href="/terms" className="hover:text-white transition-colors">Terms</a>
              <a href="/contact" className="hover:text-white transition-colors">Contact</a>
            </div>
            <p className="text-zinc-600 text-sm">
              © 2024 LeadForge AI. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </>
  )
}
