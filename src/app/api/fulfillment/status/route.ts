import { NextResponse } from 'next/server';
import { trackEvent } from '@/lib/posthog';

export async function POST(request: Request) {
  try {
    const { userId, status, details } = await request.json();

    // Validate request
    const apiKey = request.headers.get('x-api-key');
    if (apiKey !== process.env.INTERNAL_API_KEY) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 1. Update project status in Supabase (placeholder)
    // await supabase.from('projects').update({ status, details }).eq('user_id', userId);

    // 2. Track milestone in PostHog
    trackEvent(userId, 'fulfillment_milestone_reached', {
      status,
      details,
    });

    // 3. Trigger notification if status is 'completed' or 'action_required'
    if (status === 'action_required' || status === 'milestone_reached') {
       // Forward to Make.com for Push/Email notification
       if (process.env.MAKE_NOTIFICATION_WEBHOOK_URL) {
         await fetch(process.env.MAKE_NOTIFICATION_WEBHOOK_URL, {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({ userId, status, details }),
         });
       }
    }

    return NextResponse.json({ success: true, message: `Status updated to ${status}` });
  } catch (error: any) {
    console.error('Fulfillment update error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
