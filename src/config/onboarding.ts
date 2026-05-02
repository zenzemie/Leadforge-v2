export interface RoadmapPhase {
  title: string;
  days: string;
  description: string;
  goal: string;
}

export interface IndustryRoadmap {
  industry: string;
  goal: string;
  phases: RoadmapPhase[];
}

export const industryRoadmaps: Record<string, IndustryRoadmap> = {
  restaurants: {
    industry: "Restaurants",
    goal: "Increase Table Turnover by 30%",
    phases: [
      {
        title: "Discovery & Revenue Scan",
        days: "Days 1-7",
        description: "Identify high-intent local diners and corporate event planners. We scan for businesses with poor booking tech.",
        goal: "Identify \$5,000+ in potential group booking revenue.",
      },
      {
        title: "Outreach",
        days: "Days 8-14",
        description: "Automated personalized invites with 'First Visit' incentives and group booking offers.",
        goal: "Send 200+ personalized invites.",
      },
      {
        title: "Conversion",
        days: "Days 15-21",
        description: "Mobile-optimized landing pages with integrated reservation widgets (OpenTable/Resy).",
        goal: "Set up landing page with booking integration.",
      },
      {
        title: "Optimization",
        days: "Days 22-30",
        description: "Analyze peak time data and adjust outreach to fill slow hours.",
        goal: "Achieve 15% increase in slow-hour bookings.",
      },
    ],
  },
  hotels: {
    industry: "Hotels",
    goal: "Reduce Booking Abandonment by 40%",
    phases: [
      {
        title: "Integration & Recovery Setup",
        days: "Days 1-7",
        description: "Connect booking engine data. We immediately identify 'Lost Revenue' from the last 30 days.",
        goal: "Recover \$2,500+ in abandoned bookings.",
      },
      {
        title: "Recovery",
        days: "Days 8-14",
        description: "Multi-channel (SMS/Email) recovery sequence triggered within 15 minutes of abandonment.",
        goal: "Set up automated SMS recovery sequence.",
      },
      {
        title: "Social Proof",
        days: "Days 15-21",
        description: "Dynamic landing pages showing real-time booking activity and guest testimonials.",
        goal: "Deploy dynamic social proof on booking pages.",
      },
      {
        title: "Retention",
        days: "Days 22-30",
        description: "Automated loyalty outreach and post-stay review requests.",
        goal: "Automate review collection from checkout events.",
      },
    ],
  },
  ecommerce: {
    industry: "E-commerce",
    goal: "Convert Abandoned Carts with AI",
    phases: [
      {
        title: "Analysis & Leak Detection",
        days: "Days 1-7",
        description: "Analyze tech stack for conversion leaks. We find exactly where you're losing money.",
        goal: "Find \$10,000+ in annual conversion leakage.",
      },
      {
        title: "Hyper-Personalization",
        days: "Days 8-14",
        description: "AI-generated product recommendations based on browsing behavior.",
        goal: "Enable AI recommendations in follow-up emails.",
      },
      {
        title: "Scarcity Funnels",
        days: "Days 15-21",
        description: "Countdown-timer landing pages for 'Final Call' abandoned cart offers.",
        goal: "Launch 2 high-conversion scarcity landing pages.",
      },
      {
        title: "Scaling",
        days: "Days 22-30",
        description: "Expand to lookalike audience lead discovery.",
        goal: "Generate 500 new lookalike leads.",
      },
    ],
  },
  healthcare: {
    industry: "Healthcare",
    goal: "Reduce No-Shows by 50%",
    phases: [
      {
        title: "Audit & Efficiency Scan",
        days: "Days 1-7",
        description: "Import patient schedule data. We identify 'No-Show' patterns that cost you profit.",
        goal: "Identify \$3,000+ in Monthly 'Lost Time' revenue.",
      },
      {
        title: "Intelligent Reminders",
        days: "Days 8-14",
        description: "AI-driven reminders with one-click rescheduling via WhatsApp/SMS.",
        goal: "Reduce first-week no-shows by 10%.",
      },
      {
        title: "Education",
        days: "Days 15-21",
        description: "Automated pre-appointment prep instructions and value-based content.",
        goal: "Achieve 90% pre-appointment form completion.",
      },
      {
        title: "Feedback",
        days: "Days 22-30",
        description: "Patient satisfaction surveys and automated review solicitation.",
        goal: "Secure 10 new 5-star reviews per doctor.",
      },
    ],
  },
  realestate: {
    industry: "Real Estate",
    goal: "Capture and Nurture Leads 24/7",
    phases: [
      {
        title: "Targeting & Pipeline Build",
        days: "Days 1-7",
        description: "Lead discovery focusing on high-value life events. We build your 'Hot' list.",
        goal: "Identify \$25,000+ in potential commission pipeline.",
      },
      {
        title: "Instant Response",
        days: "Days 8-14",
        description: "Deploy 24/7 AI Sales Assistant to handle all initial property inquiries.",
        goal: "Zero missed inquiries for the first week.",
      },
      {
        title: "Drip Nurture",
        days: "Days 15-21",
        description: "Weekly market updates and 'Hidden Gem' property alerts via email.",
        goal: "Achieve 25% email open rate.",
      },
      {
        title: "Human Handoff",
        days: "Days 22-30",
        description: "Automated escalation of 'Hot' leads to the agent for closing calls.",
        goal: "Deliver 5+ highly qualified sales calls.",
      },
    ],
  },
};

export const quickWinsChecklist = [
  {
    id: "data_connection",
    title: "Data Connection",
    description: "Connect at least one lead source (Google Places, Apollo, or BuiltWith).",
    timeframe: "First 12 hours",
  },
  {
    id: "first_leads",
    title: "First 50 Leads",
    description: "Run a discovery scan and identify your first 50 high-potential leads.",
    timeframe: "First 24 hours",
  },
  {
    id: "bot_activation",
    title: "Bot Activation",
    description: "Enable the AI Sales Conversation bot on your landing page.",
    timeframe: "First 24 hours",
  },
  {
    id: "outreach_launch",
    title: "Outreach Launch",
    description: "Start your first automated outreach sequence for at least 10 leads.",
    timeframe: "First 36 hours",
  },
  {
    id: "payment_setup",
    title: "Payment Setup",
    description: "Complete Stripe integration to enable automated client billing.",
    timeframe: "First 48 hours",
  },
];
