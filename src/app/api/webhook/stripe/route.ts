import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { trackEvent } from '@/lib/posthog';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(request: Request) {
  const body = await request.text();
  const signature = (await headers()).get('stripe-signature') as string;

  let event;

  try {
    if (!webhookSecret) {
      throw new Error('STRIPE_WEBHOOK_SECRET is not set');
    }
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: any) {
    console.error(`Webhook signature verification failed: ${err.message}`);
    return NextResponse.json({ error: err.message }, { status: 400 });
  }

  const session = event.data.object as any;

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      console.log(`Payment successful for session: ${session.id}`);
      
      const { userId, planType } = session.metadata;

      // Track Conversion in PostHog
      trackEvent(userId || session.customer_email, 'subscription_created', {
        plan: planType,
        revenue: session.amount_total / 100,
        currency: session.currency,
        sessionId: session.id
      });
      
      // 1. Update user subscription status in Supabase
      // 2. Trigger Onboarding Email via SendGrid/Make
      // 3. Create initial dashboard settings
      
      // Trigger Internal Onboarding Endpoint
      if (process.env.INTERNAL_API_KEY) {
        await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/automation/onboarding`, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'x-api-key': process.env.INTERNAL_API_KEY
          },
          body: JSON.stringify({
            userId,
            email: session.customer_email,
            planType,
            revenue: session.amount_total / 100
          }),
        });
      }

      break;

    case 'customer.subscription.deleted':
      console.log(`Subscription deleted: ${session.id}`);
      // Update user status to 'inactive'
      break;

    default:
      console.log(`Unhandled event type: ${event.type}`);
  }

  return NextResponse.json({ received: true });
}
