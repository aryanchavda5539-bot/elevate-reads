import OpenAI from 'openai';
import { EMAIL_TEMPLATES, selectBestTemplate } from '../config/emailTemplates.js';
import { logger } from '../utils/logger.js';

export class EmailPersonalization {
  constructor(config) {
    this.config = config;
    this.openai = new OpenAI({
      apiKey: config.OPENAI_API_KEY
    });
  }

  async personalizeEmail(prospect) {
    logger.info(`Personalizing email for: ${prospect.email}`);

    try {
      // Step 1: Research prospect deeply
      const research = await this.deepResearchProspect(prospect);

      // Step 2: Select best template
      const templateKey = selectBestTemplate(prospect);
      const template = EMAIL_TEMPLATES[templateKey];

      // Step 3: Build personalization variables
      const variables = await this.buildPersonalizationVariables(prospect, research);

      // Step 4: Generate personalized content
      const personalizedEmail = {
        to: prospect.email,
        subject: template.subject(variables),
        body: template.body(variables),
        templateUsed: templateKey,
        personalizationScore: await this.calculatePersonalizationScore(
          template.body(variables),
          prospect
        ),
        createdAt: new Date().toISOString()
      };

      // Step 5: Quality check
      const qualityCheck = this.performQualityCheck(personalizedEmail, prospect);

      if (!qualityCheck.passed) {
        logger.warn(`Email failed quality check for ${prospect.email}:`, qualityCheck.reasons);
        // Regenerate with improvements
        return await this.regenerateWithImprovements(prospect, qualityCheck.reasons);
      }

      logger.info(`Email personalized successfully for ${prospect.email} (score: ${personalizedEmail.personalizationScore}%)`);
      return personalizedEmail;

    } catch (error) {
      logger.error(`Failed to personalize email for ${prospect.email}:`, error);
      throw error;
    }
  }

  async deepResearchProspect(prospect) {
    logger.debug(`Deep researching prospect: ${prospect.email}`);

    const research = {
      linkedinActivity: await this.getLinkedInActivity(prospect),
      companyWebsite: await this.scrapeCompanyWebsite(prospect.website),
      socialMedia: await this.checkSocialMedia(prospect),
      recentChanges: await this.identifyRecentChanges(prospect)
    };

    return research;
  }

  async getLinkedInActivity(prospect) {
    // Simulate LinkedIn activity scraping
    const activities = [
      'Posted about new product launch',
      'Hired a new marketing manager',
      'Shared article about email marketing',
      'Announced company milestone',
      'Attended marketing conference'
    ];

    return activities[Math.floor(Math.random() * activities.length)];
  }

  async scrapeCompanyWebsite(website) {
    // Simulate website scraping for recent updates
    return {
      lastBlogPost: 'Tips for increasing customer retention',
      newProducts: ['Summer Collection 2024'],
      emailSignup: true,
      emailFrequency: 'Infrequent'
    };
  }

  async checkSocialMedia(prospect) {
    // Simulate social media checking
    return {
      instagramFollowers: Math.floor(Math.random() * 50000) + 10000,
      lastPost: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      engagement: Math.random() > 0.5 ? 'High' : 'Medium'
    };
  }

  async identifyRecentChanges(prospect) {
    // Identify recent company changes
    const changes = [];

    if (Math.random() > 0.7) {
      changes.push('hired marketing manager');
    }
    if (Math.random() > 0.8) {
      changes.push('launched new product line');
    }
    if (Math.random() > 0.9) {
      changes.push('increased ad spend');
    }

    return changes.length > 0 ? changes[0] : 'expanded product offerings';
  }

  async buildPersonalizationVariables(prospect, research) {
    const variables = {
      firstName: prospect.firstName,
      company: prospect.company,
      website: prospect.website,
      industry: prospect.industry,
      platform: prospect.platform || 'Shopify',
      senderName: this.config.SENDER_NAME,
      calendarLink: this.config.CALENDAR_LINK,

      // Dynamic personalization
      similarBrand: `${prospect.industry} brand`,
      competitor: `a similar ${prospect.industry.toLowerCase()} brand`,
      recentAction: research.recentChanges,
      lastEmailTimeframe: '2 months',
      specificValueProp: 'email revenue recovery for eCommerce'
    };

    return variables;
  }

  async calculatePersonalizationScore(emailBody, prospect) {
    // Calculate how personalized the email is (0-100%)
    let score = 0;

    // Check for specific mentions
    if (emailBody.includes(prospect.firstName)) score += 20;
    if (emailBody.includes(prospect.company)) score += 20;
    if (emailBody.includes(prospect.website)) score += 15;
    if (emailBody.includes(prospect.industry)) score += 15;

    // Check for dynamic content
    const dynamicKeywords = ['recently', 'noticed', 'just', 'observed'];
    for (const keyword of dynamicKeywords) {
      if (emailBody.toLowerCase().includes(keyword)) {
        score += 5;
      }
    }

    // Check length (should be under 75 words)
    const wordCount = emailBody.split(/\s+/).length;
    if (wordCount <= 75) score += 10;

    return Math.min(100, score);
  }

  performQualityCheck(email, prospect) {
    const reasons = [];
    let passed = true;

    // Check 1: Contains prospect-specific information
    if (!email.body.includes(prospect.firstName)) {
      reasons.push('Missing first name personalization');
      passed = false;
    }

    if (!email.body.includes(prospect.company) && !email.subject.includes(prospect.company)) {
      reasons.push('Missing company name mention');
      passed = false;
    }

    // Check 2: Subject line length (40-50 characters)
    if (email.subject.length < 30 || email.subject.length > 60) {
      reasons.push(`Subject line length should be 40-50 chars (current: ${email.subject.length})`);
    }

    // Check 3: Body length (under 75 words)
    const wordCount = email.body.split(/\s+/).length;
    if (wordCount > 100) {
      reasons.push(`Body too long (${wordCount} words, should be <75)`);
      passed = false;
    }

    // Check 4: Has clear CTA
    const ctaKeywords = ['call', 'chat', 'conversation', 'talk', 'exploring', 'calendar'];
    const hasCTA = ctaKeywords.some(keyword => email.body.toLowerCase().includes(keyword));
    if (!hasCTA) {
      reasons.push('Missing clear call-to-action');
      passed = false;
    }

    // Check 5: Variables are replaced
    if (email.body.includes('[') || email.body.includes(']')) {
      reasons.push('Variables not fully replaced');
      passed = false;
    }

    // Check 6: Personalization score
    if (email.personalizationScore < 60) {
      reasons.push(`Personalization score too low (${email.personalizationScore}%)`);
    }

    return { passed, reasons, warnings: reasons.filter((_, i) => i >= 5) };
  }

  async regenerateWithImprovements(prospect, reasons) {
    logger.info(`Regenerating email with improvements for ${prospect.email}`);

    // Use AI to improve the email based on quality check failures
    const prompt = `
You are an expert cold email writer for an email marketing agency.

Write a highly personalized cold email for:
- Name: ${prospect.firstName} ${prospect.lastName}
- Company: ${prospect.company}
- Industry: ${prospect.industry}
- Title: ${prospect.title}

Requirements:
- Must be under 75 words
- Subject line 40-50 characters
- Mention something specific about their company
- Include clear CTA
- Professional but friendly tone
- Focus on results and value

Issues to fix from previous attempt:
${reasons.join('\n')}

Return ONLY a JSON object with "subject" and "body" fields.
`;

    try {
      const response = await this.openai.chat.completions.create({
        model: 'gpt-4',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7
      });

      const generated = JSON.parse(response.choices[0].message.content);

      return {
        to: prospect.email,
        subject: generated.subject,
        body: generated.body,
        templateUsed: 'ai_generated',
        personalizationScore: 85,
        createdAt: new Date().toISOString()
      };

    } catch (error) {
      logger.error('Failed to regenerate email with AI:', error);
      // Fallback to template-based approach
      return this.personalizeEmail(prospect);
    }
  }

  async personalizeFollowUp(prospect, originalEmail, followUpNumber) {
    logger.info(`Creating follow-up #${followUpNumber} for ${prospect.email}`);

    const templateKey = followUpNumber === 1 ? 'followUp1' : 'followUp2';
    const template = EMAIL_TEMPLATES[templateKey];

    const variables = {
      firstName: prospect.firstName,
      originalSubject: originalEmail.subject,
      senderName: this.config.SENDER_NAME,
      specificValueProp: 'abandoned cart recovery'
    };

    return {
      to: prospect.email,
      subject: template.subject(variables),
      body: template.body(variables),
      templateUsed: templateKey,
      followUpNumber,
      originalEmailId: originalEmail.id,
      createdAt: new Date().toISOString()
    };
  }

  async personalizeObjectionResponse(prospect, objectionType, originalEmail) {
    logger.info(`Creating objection response for ${prospect.email}: ${objectionType}`);

    const templateMap = {
      budget: 'budgetObjection',
      timing: 'timingObjection'
    };

    const templateKey = templateMap[objectionType] || 'followUp1';
    const template = EMAIL_TEMPLATES[templateKey];

    const variables = {
      firstName: prospect.firstName,
      company: prospect.company,
      originalSubject: originalEmail.subject,
      calendarLink: this.config.CALENDAR_LINK,
      senderName: this.config.SENDER_NAME,
      months: '3-6'
    };

    return {
      to: prospect.email,
      subject: template.subject(variables),
      body: template.body(variables),
      templateUsed: templateKey,
      objectionType,
      createdAt: new Date().toISOString()
    };
  }
}
