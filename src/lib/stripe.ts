import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not defined in environment variables');
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2025-01-27-preview', // Use a stable version or latest available
  typescript: true,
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
