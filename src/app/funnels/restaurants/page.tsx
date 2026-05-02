"use client";

import { IndustryLandingPage } from "@/components/funnels/IndustryLandingPage";

export default function RestaurantFunnelPage() {
  return (
    <IndustryLandingPage 
      title="Scale Your Restaurant to 7-Figures"
      subtitle="Reduce no-shows by 50% and increase table turnover with our AI-driven guest engagement machine."
      ctaText="Boost My Revenue"
      heroImage="/assets/restaurant-hero.png"
      features={[
        "AI-Powered Reservation Reminders",
        "Automated Review Collection",
        "Dynamic Scarcity Booking Engine",
        "Behavioral Guest Retargeting",
        "VIP Loyalty Automation",
        "Real-time ROI Dashboard"
      ]}
    />
  );
}
