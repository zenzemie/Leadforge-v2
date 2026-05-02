import LandingPageABTest from "@/components/growth/LandingPageABTest";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#050505] text-white selection:bg-zinc-800 selection:text-white">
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
          Sign In
        </a>
      </nav>

      <main className="flex-1">
        {/* Hero Section with A/B Test */}
        <section className="relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-white/[0.03] blur-[120px] rounded-full pointer-events-none" />
          <LandingPageABTest />
        </section>

        {/* Pricing Section (Metric Trigger) */}
        <section id="pricing" className="py-24 px-6 border-t border-zinc-900 bg-zinc-950/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Choose Your Sales Machine</h2>
              <p className="text-zinc-400">From solo-founder to enterprise powerhouse.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Starter */}
              <div className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 flex flex-col">
                <h3 className="text-xl font-bold mb-2 text-white">Starter</h3>
                <div className="text-4xl font-bold mb-6 text-white">$997 <span className="text-lg text-zinc-500 font-normal">setup</span></div>
                <ul className="space-y-4 mb-8 text-zinc-400 flex-1">
                  <li className="flex items-center gap-2 text-zinc-400">✓ 1,000 Verified Leads / mo</li>
                  <li className="flex items-center gap-2 text-zinc-400">✓ AI Personalization v1</li>
                  <li className="flex items-center gap-2 text-zinc-400">✓ Email Only Outreach</li>
                </ul>
                <button className="w-full py-4 rounded-xl bg-white text-black font-bold hover:bg-zinc-200 transition-all">Get Started</button>
              </div>

              {/* Pro */}
              <div className="p-8 rounded-3xl bg-zinc-900 border-2 border-white/10 relative flex flex-col transform md:-translate-y-4 shadow-2xl">
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-white text-black text-[10px] font-black uppercase px-3 py-1 rounded-full">Most Popular</div>
                <h3 className="text-xl font-bold mb-2 text-white">Pro</h3>
                <div className="text-4xl font-bold mb-6 text-white">$1,997 <span className="text-lg text-zinc-500 font-normal">setup</span></div>
                <ul className="space-y-4 mb-8 text-zinc-400 flex-1">
                  <li className="flex items-center gap-2 text-white font-medium">✓ 5,000 Verified Leads / mo</li>
                  <li className="flex items-center gap-2 text-white font-medium">✓ Psychological Sequence AI</li>
                  <li className="flex items-center gap-2 text-white font-medium">✓ LinkedIn + Email + SMS</li>
                  <li className="flex items-center gap-2 text-white font-medium">✓ Priority Support</li>
                </ul>
                <button className="w-full py-4 rounded-xl bg-white text-black font-bold hover:bg-zinc-200 transition-all">Get Pro</button>
              </div>

              {/* Elite */}
              <div className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 flex flex-col">
                <h3 className="text-xl font-bold mb-2 text-white">Elite</h3>
                <div className="text-4xl font-bold mb-6 text-white">$4,997 <span className="text-lg text-zinc-500 font-normal">setup</span></div>
                <ul className="space-y-4 mb-8 text-zinc-400 flex-1">
                  <li className="flex items-center gap-2 text-zinc-400">✓ Unlimited Leads</li>
                  <li className="flex items-center gap-2 text-zinc-400">✓ Voice AI Conversationalist</li>
                  <li className="flex items-center gap-2 text-zinc-400">✓ Custom CRM Integration</li>
                  <li className="flex items-center gap-2 text-zinc-400">✓ Dedicated Growth Manager</li>
                </ul>
                <button className="w-full py-4 rounded-xl bg-white text-black font-bold hover:bg-zinc-200 transition-all">Go Elite</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-zinc-900 text-center text-zinc-600 text-sm">
        <p>© 2024 LeadForge AI. All rights reserved.</p>
      </footer>
    </div>
  );
}
