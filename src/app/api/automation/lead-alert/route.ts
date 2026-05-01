import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const leadData = await request.json();
    
    // Validate request (e.g., API key check)
    const apiKey = request.headers.get('x-api-key');
    if (apiKey !== process.env.INTERNAL_API_KEY) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Forward to Make.com Webhook
    if (process.env.MAKE_LEAD_ALERT_WEBHOOK_URL) {
      await fetch(process.env.MAKE_LEAD_ALERT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData),
      });
    }

    return NextResponse.json({ success: true, message: 'Lead alert forwarded to automation' });
  } catch (error: any) {
    console.error('Lead alert error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
