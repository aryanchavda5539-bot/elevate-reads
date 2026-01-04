import Anthropic from '@anthropic-ai/sdk';
import { config } from '../config/index.js';

const anthropic = new Anthropic({
  apiKey: config.apiKeys.anthropic,
});

export async function generatePersonalizedEmail(prospect, template, researchData) {
  const prompt = `You are writing a personalized cold email for lead generation.

TARGET PROSPECT:
- Name: ${prospect.first_name} ${prospect.last_name || ''}
- Company: ${prospect.company}
- Title: ${prospect.title || 'Unknown'}
- Industry: ${prospect.industry || 'eCommerce'}
- Website: ${prospect.website || 'N/A'}

RESEARCH DATA:
${researchData || 'Limited research available'}

EMAIL TEMPLATE TO PERSONALIZE:
${template}

INSTRUCTIONS:
1. Replace all [VARIABLES] with specific prospect data
2. Add 1-2 highly specific personalizations based on their company/industry
3. Keep subject line under 50 characters
4. Keep body under 75 words
5. Include ONE clear call-to-action
6. Make it feel hand-written, not template-based
7. Use their name naturally (not "Hi [NAME]")

Return ONLY the email in this format:
SUBJECT: [subject line]
BODY:
[email body]`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [{
        role: 'user',
        content: prompt,
      }],
    });

    const response = message.content[0].text;
    const subjectMatch = response.match(/SUBJECT:\s*(.+)/);
    const bodyMatch = response.match(/BODY:\s*([\s\S]+)/);

    return {
      subject: subjectMatch ? subjectMatch[1].trim() : 'Quick question',
      body: bodyMatch ? bodyMatch[1].trim() : response,
    };
  } catch (error) {
    console.error('[Anthropic] Error generating email:', error.message);
    throw error;
  }
}

export async function classifyReply(replyContent, originalEmail) {
  const prompt = `You are analyzing a reply to a cold email for lead generation.

ORIGINAL EMAIL SENT:
${originalEmail}

PROSPECT'S REPLY:
${replyContent}

Classify this reply and extract key information.

Return your analysis in this exact JSON format:
{
  "classification": "interested" | "objection" | "not_interested",
  "confidence_score": 0.0-1.0,
  "sentiment": "positive" | "neutral" | "negative",
  "pain_points": ["pain point 1", "pain point 2"],
  "budget_signal": "yes" | "no" | "maybe",
  "timeline_signal": "immediate" | "1-3 months" | "3+ months" | "unknown",
  "key_phrases": ["key phrase 1", "key phrase 2"],
  "recommended_action": "brief next step recommendation"
}

Classification criteria:
- "interested": Uses phrases like "interested", "tell me more", "how does this work", "sounds good", asks questions
- "objection": Questions budget, timing, skeptical, "too expensive", "not right now"
- "not_interested": Explicit "no thanks", "not looking", unsubscribe request`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 512,
      messages: [{
        role: 'user',
        content: prompt,
      }],
    });

    const response = message.content[0].text;
    const jsonMatch = response.match(/\{[\s\S]*\}/);

    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    return {
      classification: 'not_interested',
      confidence_score: 0.5,
      sentiment: 'neutral',
      pain_points: [],
      budget_signal: 'unknown',
      timeline_signal: 'unknown',
      key_phrases: [],
      recommended_action: 'Review reply manually',
    };
  } catch (error) {
    console.error('[Anthropic] Error classifying reply:', error.message);
    throw error;
  }
}

export async function enrichProspectData(prospect) {
  const prompt = `Research and provide insights about this prospect for lead generation:

Company: ${prospect.company}
Website: ${prospect.website || 'Unknown'}
Industry: ${prospect.industry || 'eCommerce'}

Provide a brief summary (2-3 sentences) of:
1. What the company does
2. Recent notable changes or announcements (if any)
3. Potential pain points for email marketing

Keep it concise and actionable for personalization.`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-3-5-haiku-20241022',
      max_tokens: 256,
      messages: [{
        role: 'user',
        content: prompt,
      }],
    });

    return message.content[0].text;
  } catch (error) {
    console.error('[Anthropic] Error enriching prospect:', error.message);
    return `${prospect.company} is an eCommerce business in the ${prospect.industry || 'retail'} industry.`;
  }
}
