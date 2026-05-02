"use client";

import { IndustryLandingPage } from "@/components/funnels/IndustryLandingPage";

export default function HotelFunnelPage() {
  return (
    <IndustryLandingPage 
      title="Eliminate Booking Abandonment Forever"
      subtitle="The luxury AI concierge that recaptures 40% of lost bookings while you sleep."
      ctaText="Maximize Occupancy"
      heroImage="/assets/hotel-hero.png"
      features={[
        "24/7 Smart Guest Concierge",
        "Automated Abandoned Cart Recovery",
        "Personalized Upsell Sequences",
        "Direct Booking Incentivization",
        "Multi-channel Guest Messaging",
        "Predictive Demand Analytics"
      ]}
    />
  );
}
