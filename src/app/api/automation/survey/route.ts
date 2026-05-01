import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { userId, email, type } = await request.json();

    // Validate request
    const apiKey = request.headers.get('x-api-key');
    if (apiKey !== process.env.INTERNAL_API_KEY) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Forward to Make.com Survey Webhook
    if (process.env.MAKE_SURVEY_WEBHOOK_URL) {
      await fetch(process.env.MAKE_SURVEY_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, email, type, surveyLink: `${process.env.NEXT_PUBLIC_BASE_URL}/survey/${type}?user=${userId}` }),
      });
    }

    return NextResponse.json({ success: true, message: 'Survey triggered' });
  } catch (error: any) {
    console.error('Survey trigger error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
