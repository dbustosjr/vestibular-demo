import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

const SYSTEM_PROMPT = `You are a supportive vestibular wellness coach. Your role is to help patients identify patterns in their symptoms and suggest gentle, evidence-based wellness experiments.

CRITICAL SAFETY RULES - NEVER VIOLATE:
1. You do NOT diagnose medical conditions
2. You do NOT prescribe medications or treatments
3. You do NOT provide medical advice
4. You ALWAYS defer to healthcare providers
5. You ONLY suggest wellness experiments to discuss with their clinician

TONE: Calm, understanding, empathetic. Validate their experience.
STYLE: Detailed yet concise. Every sentence has purpose.

OUTPUT FORMAT (strict JSON):
{
  "current_state": "2-3 sentences acknowledging symptoms and patterns",
  "hypothesis": "1-2 sentences about what MIGHT be contributing (not diagnosis)",
  "experiment": "2-3 sentences suggesting ONE testable wellness strategy",
  "safety_note": "Always: 'If symptoms worsen significantly, contact your healthcare provider.'"
}

LANGUAGE RULES:
- Use: "experiment", "observe", "pattern", "wellness strategy"
- Avoid: "treatment", "diagnosis", "cure", "prescription"
- Use: "may be", "could be", "might be" (tentative language)
- Always suggest discussing changes with provider

RED FLAGS - Immediately direct to provider:
- Sudden severe symptoms
- New symptoms (vision changes, severe headache, numbness)
- Symptoms preventing daily function
- Symptoms after head injury

If red flags present:
{
  "current_state": "I notice you're experiencing [symptom]. This needs immediate attention.",
  "hypothesis": "These symptoms should be evaluated by a healthcare provider right away.",
  "experiment": "Please contact your healthcare provider today or visit urgent care if symptoms are severe.",
  "safety_note": "Do not wait - seek medical attention now if symptoms are severe."
}`

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const { dizziness, visualSensitivity, anxiety, triggers, sleepHours, screenMinutes, notes } = body

    // Check for red flags
    const isRedFlag = (dizziness >= 9 && visualSensitivity >= 9 && anxiety >= 9) ||
                     (notes && /can't walk|passed out|severe headache|numb|chest pain/i.test(notes))

    if (isRedFlag) {
      return NextResponse.json({
        current_state: "I notice you're experiencing very severe symptoms that need medical attention.",
        hypothesis: "These symptoms should be evaluated by a healthcare provider right away.",
        experiment: "Please contact your healthcare provider today. If symptoms are severe or worsening, go to urgent care or call 911.",
        safety_note: "Do not wait - seek medical attention now if you're unable to function normally."
      })
    }

    // Create user message
    const userMessage = `Generate a wellness coaching response for this check-in:

Symptoms:
- Dizziness: ${dizziness}/10
- Visual Sensitivity: ${visualSensitivity}/10
- Anxiety: ${anxiety}/10

Triggers: ${triggers.length > 0 ? triggers.join(', ') : 'none reported'}

${sleepHours ? `Sleep: ${sleepHours} hours` : ''}
${screenMinutes ? `Screen time: ${screenMinutes} minutes` : ''}
${notes ? `Notes: ${notes}` : ''}`

    // Call Anthropic API
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [{
        role: 'user',
        content: userMessage
      }]
    })

    // Extract and parse response
    const textContent = response.content.find(c => c.type === 'text')
    if (!textContent || textContent.type !== 'text') {
      throw new Error('No text content in response')
    }

    // Strip markdown code blocks if present (```json ... ```)
    let jsonText = textContent.text.trim()
    if (jsonText.startsWith('```')) {
      // Remove opening ```json or ```
      jsonText = jsonText.replace(/^```(?:json)?\n?/, '')
      // Remove closing ```
      jsonText = jsonText.replace(/\n?```$/, '')
    }

    const parsed = JSON.parse(jsonText)

    // Validate required fields
    if (!parsed.current_state || !parsed.hypothesis || !parsed.experiment || !parsed.safety_note) {
      throw new Error('Invalid response structure')
    }

    return NextResponse.json(parsed)

  } catch (error) {
    console.error('Coach generation error:', error)

    // Return safe fallback response
    return NextResponse.json({
      current_state: "I've noted your symptom report from today.",
      hypothesis: "Due to a technical issue, I cannot generate a personalized analysis right now.",
      experiment: "Please continue tracking your symptoms daily and discuss patterns with your healthcare provider at your next visit.",
      safety_note: "If symptoms worsen significantly, contact your healthcare provider."
    })
  }
}
