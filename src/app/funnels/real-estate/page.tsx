"use client";

import { IndustryLandingPage } from "@/components/funnels/IndustryLandingPage";

export default function RealEstateFunnelPage() {
  return (
    <IndustryLandingPage 
      title="Capture and Nurture Leads 24/7"
      subtitle="Turn your website into a high-performance sales agent that pre-qualifies and books viewings while you sleep."
      ctaText="Scale My Listings"
      heroImage="/assets/realestate-hero.png"
      features={[
        "24/7 AI Lead Pre-qualification",
        "Automated Viewing Scheduling",
        "Market Intelligence Reports",
        "Hyper-Local Lead Enrichment",
        "Automated Drip Campaigns",
        "Instant Property Match Alerts"
      ]}
    />
  );
}
