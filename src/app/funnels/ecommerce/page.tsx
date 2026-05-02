"use client";

import { IndustryLandingPage } from "@/components/funnels/IndustryLandingPage";

export default function EcommerceFunnelPage() {
  return (
    <IndustryLandingPage 
      title="Convert Abandoned Carts with AI"
      subtitle="Recover up to 40% of lost revenue with behavioral AI that understands your customers better than they do."
      ctaText="Maximize My Sales"
      heroImage="/assets/ecommerce-hero.png"
      features={[
        "Behavioral Cart Recovery AI",
        "Predictive Purchase Intent",
        "Dynamic Pricing Optimization",
        "Personalized Cross-sell Engine",
        "Real-time Inventory Scarcity",
        "Automated Customer LTV Scaling"
      ]}
    />
  );
}
