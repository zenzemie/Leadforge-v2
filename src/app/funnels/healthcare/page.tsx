"use client";

import { IndustryLandingPage } from "@/components/funnels/IndustryLandingPage";

export default function HealthcareFunnelPage() {
  return (
    <IndustryLandingPage 
      title="Eliminate Patient No-Shows"
      subtitle="Reduce no-shows by 50% and automate patient follow-ups with our HIPAA-compliant AI concierge."
      ctaText="Automate My Practice"
      heroImage="/assets/healthcare-hero.png"
      features={[
        "HIPAA-Compliant AI Scheduling",
        "Automated Patient Follow-ups",
        "Smart Recall Systems",
        "Digital Patient Onboarding",
        "Reputation Management for Clinics",
        "Insurance Verification Automation"
      ]}
    />
  );
}
