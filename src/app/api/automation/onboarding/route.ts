import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { email, name, planType, userId } = await request.json();
    
    // Validate request
    const apiKey = request.headers.get('x-api-key');
    if (apiKey !== process.env.INTERNAL_API_KEY) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Forward to Make.com Onboarding Webhook
    if (process.env.MAKE_ONBOARDING_WEBHOOK_URL) {
      await fetch(process.env.MAKE_ONBOARDING_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, planType, userId }),
      });
    }

    return NextResponse.json({ success: true, message: 'Onboarding triggered' });
  } catch (error: any) {
    console.error('Onboarding error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
