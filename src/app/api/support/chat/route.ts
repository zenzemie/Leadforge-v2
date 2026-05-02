import { NextRequest, NextResponse } from 'next/server'
import { getOpenAIClient } from '@/lib/openai-assistant'

// This would ideally fetch from the database
const MOCK_KB = [
  {
    title: 'Connecting your LinkedIn account safely',
    content: 'To connect your LinkedIn account, navigate to Settings > Integrations. We use a dedicated residential proxy for your account to ensure your automation behavior looks natural. Do not manually log in from multiple IP addresses while a campaign is active.'
  },
  {
    title: 'Optimizing Apollo.io for high-quality leads',
    content: 'Apollo.io data is filtered through our scoring engine. Use the "Technology Stack" filter to find businesses using outdated tools. Filter by "Recent Funding" to find businesses with budget.'
  }
]

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json()

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    // Get OpenAI client with lazy initialization
    const openai = getOpenAIClient()

    // Search KB (Simple keyword match)
    const relevantDocs = MOCK_KB.filter(doc => 
      doc.title.toLowerCase().includes(message.toLowerCase()) || 
      doc.content.toLowerCase().includes(message.toLowerCase())
    )

    const context = relevantDocs.map(d => `Title: ${d.title}\nContent: ${d.content}`).join('\n\n')

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { 
          role: 'system', 
          content: `You are the LeadForge AI Support Engineer. Help the user with technical questions. 
          Use this context if relevant:\n\n${context || 'No specific KB articles found. Use your general knowledge of SaaS and Lead Generation but stay professional.'}
          If you cannot help, suggest escalating to a human engineer.` 
        },
        { role: 'user', content: message }
      ]
    })

    const aiMessage = response.choices[0]?.message?.content

    return NextResponse.json({
      response: aiMessage,
      sources: relevantDocs.map(d => d.title),
      shouldEscalate: !relevantDocs.length || aiMessage?.toLowerCase().includes('escalate')
    })

  } catch (error: any) {
    console.error('Support Chat Error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
