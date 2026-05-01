'use client';

import { useState, useEffect } from 'react';
import posthog from 'posthog-js';

const VARIANT_A = {
  id: 'aggressive',
  headline: 'Build Your Realistic Multi-Million Dollar Sales Machine.',
  subheadline: 'LeadForge AI discovers, qualifies, and closes high-value leads while you sleep. Start making money on day 1.',
  cta: 'Start Printing Money',
};

const VARIANT_B = {
  id: 'professional',
  headline: 'Automate Your Entire B2B Sales Cycle with AI.',
  subheadline: 'From hyper-intelligent lead discovery to psychological outreach sequences. Premium sales automation for the modern agency.',
  cta: 'Get Your Free Demo',
};

export default function LandingPageABTest() {
  const [variant, setVariant] = useState(VARIANT_A);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Determine variant (simple 50/50 split)
    const storedVariant = localStorage.getItem('leadforge_ab_variant');
    let selectedVariant = storedVariant === 'professional' ? VARIANT_B : VARIANT_A;
    
    if (!storedVariant) {
      const isB = Math.random() > 0.5;
      selectedVariant = isB ? VARIANT_B : VARIANT_A;
      localStorage.setItem('leadforge_ab_variant', selectedVariant.id);
    }

    setVariant(selectedVariant);
    setLoading(false);

    // Track variant exposure in PostHog
    posthog.capture('ab_test_exposure', {
      experiment_id: 'homepage_copy_v1',
      variant: selectedVariant.id,
    });
  }, []);

  if (loading) return <div className="h-48" />;

  const handleCTAClick = () => {
    posthog.capture('cta_clicked', {
      variant: variant.id,
      location: 'hero',
    });
    // Redirect to checkout or booking
    window.location.href = '#pricing';
  };

  return (
    <div className="flex flex-col items-center text-center max-w-4xl mx-auto px-4 py-20 lg:py-32">
      <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-zinc-900 border border-zinc-800 text-zinc-400 mb-8 animate-fade-in">
        <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse" />
        New: Hyper-Intelligent Discovery Engine v2.0
      </div>
      
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
        {variant.headline.split(' ').map((word, i) => (
          <span key={i} className={word.includes('Million') || word.includes('Automate') ? 'text-zinc-50' : 'text-zinc-500'}>
            {word}{' '}
          </span>
        ))}
      </h1>
      
      <p className="text-lg md:text-xl text-zinc-400 mb-12 max-w-2xl leading-relaxed">
        {variant.subheadline}
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button 
          onClick={handleCTAClick}
          className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 transition-all active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
        >
          {variant.cta}
        </button>
        <button className="px-8 py-4 bg-zinc-900 text-white font-semibold rounded-full border border-zinc-800 hover:bg-zinc-800 transition-all active:scale-95">
          Watch 2-Min Demo
        </button>
      </div>
      
      <div className="mt-16 flex flex-col items-center gap-4">
        <div className="flex -space-x-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center text-[10px]">
              👤
            </div>
          ))}
        </div>
        <p className="text-sm text-zinc-500">
          <span className="text-zinc-300 font-medium">Joined by 124+</span> agency owners this month
        </p>
      </div>
    </div>
  );
}
