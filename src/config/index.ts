// Pricing Plans Configuration
export const PLANS = {
  starter: {
    name: 'Starter',
    setupFee: 997,
    monthlyFee: 297,
    features: [
      '100 leads/month',
      '3 campaigns',
      '1 sales funnel',
      'Email support',
      'Basic analytics',
    ],
  },
  pro: {
    name: 'Pro',
    setupFee: 1997,
    monthlyFee: 597,
    features: [
      '500 leads/month',
      '10 campaigns',
      '3 sales funnels',
      'Priority support',
      'Advanced analytics',
      'AI chatbot',
      'API integrations',
    ],
  },
  elite: {
    name: 'Elite',
    setupFee: 4997,
    monthlyFee: 1197,
    features: [
      '2000 leads/month',
      'Unlimited campaigns',
      'Unlimited funnels',
      '24/7 phone support',
      'Custom integrations',
      'AI voice assistant',
      'White-label option',
      'Dedicated account manager',
    ],
  },
  enterprise: {
    name: 'Enterprise',
    setupFee: 0,
    monthlyFee: 0, // Custom pricing
    features: [
      'Unlimited leads',
      'Unlimited everything',
      'Custom AI training',
      'On-premise deployment',
      'SLA guarantee',
      'Dedicated team',
    ],
  },
} as const

// Industry Configurations
export const INDUSTRIES = {
  restaurant: {
    name: 'Restaurant',
    painPoints: [
      'Reduce no-shows and last-minute cancellations',
      'Increase table turnover during peak hours',
      'Capture more takeout and delivery orders',
      'Build repeat customer loyalty',
    ],
    kpiMetrics: ['Table Turnover Rate', 'Reservation No-Show Rate', 'Average Order Value', 'Customer Return Rate'],
  },
  hotel: {
    name: 'Hotel & Hospitality',
    painPoints: [
      'Reduce booking abandonment',
      'Increase direct bookings vs OTA',
      'Upsell additional services',
      'Improve guest review scores',
    ],
    kpiMetrics: ['Booking Conversion Rate', 'OTA Commission Savings', 'RevPAR', 'Guest Satisfaction Score'],
  },
  ecommerce: {
    name: 'E-commerce',
    painPoints: [
      'Recover abandoned carts',
      'Increase customer lifetime value',
      'Reduce acquisition costs',
      'Build brand loyalty',
    ],
    kpiMetrics: ['Cart Recovery Rate', 'Customer Acquisition Cost', 'Repeat Purchase Rate', 'Average Order Value'],
  },
  healthcare: {
    name: 'Healthcare',
    painPoints: [
      'Reduce patient no-shows',
      'Fill appointment slots faster',
      'Improve patient retention',
      'Streamline intake process',
    ],
    kpiMetrics: ['No-Show Rate', 'Appointment Fill Rate', 'Patient Retention', 'Front Desk Efficiency'],
  },
  real_estate: {
    name: 'Real Estate',
    painPoints: [
      'Generate more qualified leads',
      'Nurture prospects until ready to buy',
      'Reduce time on unqualified inquiries',
      'Close deals faster',
    ],
    kpiMetrics: ['Lead Response Time', 'Qualified Lead Rate', 'Close Rate', 'Days on Market'],
  },
  saas: {
    name: 'SaaS / Tech',
    painPoints: [
      'Reduce churn',
      'Increase product adoption',
      'Identify at-risk accounts',
      'Drive expansion revenue',
    ],
    kpiMetrics: ['Monthly Recurring Revenue', 'Churn Rate', 'Net Revenue Retention', 'Product Usage Metrics'],
  },
} as const

// Channel Configuration
export const CHANNELS = {
  linkedin: {
    name: 'LinkedIn',
    icon: 'Linkedin',
    maxDaily: 50,
    dailyLimit: 50,
  },
  email: {
    name: 'Email',
    icon: 'Mail',
    maxDaily: 200,
    dailyLimit: 200,
  },
  whatsapp: {
    name: 'WhatsApp',
    icon: 'MessageCircle',
    maxDaily: 100,
    dailyLimit: 100,
  },
  sms: {
    name: 'SMS',
    icon: 'Smartphone',
    maxDaily: 100,
    dailyLimit: 100,
  },
} as const

// Lead Scoring Weights
export const LEAD_SCORING = {
  revenuePotential: 25,
  techCompatibility: 20,
  fundingActivity: 15,
  reputationScore: 15,
  seasonalIndicator: 10,
  engagementScore: 15,
} as const

// API Rate Limits
export const RATE_LIMITS = {
  googlePlaces: 100, // per minute
  apollo: 1000, // per hour
  linkedIn: 100, // per day
  builtWith: 1000, // per day
} as const

// Demo Booking Slots
export const DEMO_SLOTS = [
  { time: '09:00', label: '9:00 AM EST' },
  { time: '10:00', label: '10:00 AM EST' },
  { time: '11:00', label: '11:00 AM EST' },
  { time: '13:00', label: '1:00 PM EST' },
  { time: '14:00', label: '2:00 PM EST' },
  { time: '15:00', label: '3:00 PM EST' },
  { time: '16:00', label: '4:00 PM EST' },
] as const

// Environment Configuration
export const ENV = {
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '',
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
} as const