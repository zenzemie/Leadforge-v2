import Stripe from 'stripe';

// Lazy initialization - client created on first use, not at module load time
let cachedStripe: Stripe | null = null;

export function getStripe(): Stripe {
  if (cachedStripe) {
    return cachedStripe;
  }

  const apiKey = process.env.STRIPE_SECRET_KEY;
  
  // During build time, don't throw - let runtime handle missing key
  if (!apiKey) {
    if (process.env.NODE_ENV === 'production' && process.env.VERCEL === 'true') {
      console.warn('STRIPE_SECRET_KEY not set during build - using placeholder');
    }
    // Return client with placeholder - actual calls will fail with proper error
    cachedStripe = new Stripe('placeholder-during-build', {
      apiVersion: '2025-02-24.acacia',
      typescript: true,
    });
    return cachedStripe;
  }
  
  cachedStripe = new Stripe(apiKey, {
    apiVersion: '2025-02-24.acacia',
    typescript: true,
  });
  return cachedStripe;
}

// Alias for backward compatibility
export const getStripeClient = getStripe;

// Lazy stripe proxy - use getStripe() for actual calls, this is for backward compatibility
// This allows `import { stripe } from '@/lib/stripe'` to work while still being lazy
export const stripe = new Proxy({} as Stripe, {
  get(_target, prop) {
    const client = getStripe();
    return (client as any)[prop];
  },
});

export const PLANS = {
  STARTER: {
    name: 'Starter',
    setupPrice: 99700, // in cents
    monthlyPrice: 29700,
    priceId: process.env.STRIPE_STARTER_PRICE_ID,
  },
  PRO: {
    name: 'Pro',
    setupPrice: 199700,
    monthlyPrice: 59700,
    priceId: process.env.STRIPE_PRO_PRICE_ID,
  },
  ELITE: {
    name: 'Elite',
    setupPrice: 499700,
    monthlyPrice: 119700,
    priceId: process.env.STRIPE_ELITE_PRICE_ID,
  },
};