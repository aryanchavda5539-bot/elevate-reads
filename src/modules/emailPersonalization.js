import OpenAI from 'openai';
import config from '../config/index.js';
import logger from '../utils/logger.js';
import { getDatabase } from '../database/init.js';

/**
 * Email Personalization Module
 * Uses AI to personalize email templates for each prospect
 */

class EmailPersonalization {
    constructor() {
        this.db = getDatabase();
        this.openai = config.openai.apiKey ? new OpenAI({ apiKey: config.openai.apiKey }) : null;
    }

    /**
     * Get email template by type
     */
    getTemplate(templateType = 'direct_problem') {
        const stmt = this.db.prepare(`
            SELECT * FROM email_templates 
            WHERE template_type = ? AND is_active = 1
            LIMIT 1
        `);
        return stmt.get(templateType);
    }

    /**
     * Get best performing template
     */
    getBestTemplate() {
        const stmt = this.db.prepare(`
            SELECT * FROM email_templates 
            WHERE is_active = 1 AND times_sent > 0
            ORDER BY reply_rate DESC, open_rate DESC
            LIMIT 1
        `);
        
        const best = stmt.get();
        
        // If no templates have been sent yet, use direct_problem as default
        if (!best) {
            return this.getTemplate('direct_problem');
        }
        
        return best;
    }

    /**
     * Replace template variables with prospect data
     */
    replaceVariables(template, prospect, additionalData = {}) {
        let text = template;

        const replacements = {
            '[FIRST_NAME]': prospect.first_name || 'there',
            '[LAST_NAME]': prospect.last_name || '',
            '[COMPANY]': prospect.company_name || 'your company',
            '[COMPANY_NAME]': prospect.company_name || 'your company',
            '[COMPANY_WEBSITE]': prospect.company_website || '',
            '[NICHE]': prospect.industry || 'eCommerce',
            '[YOUR_NAME]': config.agent.yourName || 'The Team',
            '[CALENDAR_LINK]': config.agent.calendarLink || '',
            '[SIMILAR_BRAND_IN_NICHE]': additionalData.similarBrand || `a ${prospect.industry || 'similar'} brand`,
            '[COMPETITOR_IN_NICHE]': additionalData.competitor || `another ${prospect.industry || 'similar'} brand`,
            '[COMPETITOR]': additionalData.competitor || 'a competitor',
            '[RECENT_ACTION]': additionalData.recentAction || 'expanded your team',
            '[TIMEFRAME]': additionalData.timeframe || '3 weeks'
        };

        for (const [placeholder, value] of Object.entries(replacements)) {
            text = text.replace(new RegExp(placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), value);
        }

        return text;
    }

    /**
     * Use AI to enhance personalization
     */
    async enhanceWithAI(baseEmail, prospect) {
        if (!this.openai) {
            logger.warn('OpenAI not configured, skipping AI enhancement', { module: 'EmailPersonalization' });
            return baseEmail;
        }

        try {
            const prompt = `You are an expert email copywriter for an email marketing agency called "${config.agent.agencyName}".

Your task is to personalize this cold email for a prospect. Make it feel hand-written and specific to them.

PROSPECT INFORMATION:
- Name: ${prospect.first_name} ${prospect.last_name}
- Company: ${prospect.company_name}
- Industry: ${prospect.industry || 'eCommerce'}
- Title: ${prospect.title || 'Marketing Leader'}
- Website: ${prospect.company_website || 'N/A'}
- Recent Activity: ${prospect.recent_hiring ? 'Recently hired new team members' : 'No recent hiring'}
${prospect.recent_product_launch ? '- Recently launched new products' : ''}

BASE EMAIL:
${baseEmail}

INSTRUCTIONS:
1. Keep the email under 75 words
2. Make it feel personal and specific to ${prospect.first_name}
3. Reference something specific about their company or industry
4. Keep the tone professional but friendly
5. Maintain the core value proposition
6. End with a clear, low-pressure CTA
7. Do NOT use generic phrases like "I hope this email finds you well"
8. Do NOT be overly salesy

Return ONLY the personalized email body, no subject line, no explanations.`;

            const response = await this.openai.chat.completions.create({
                model: config.openai.model,
                messages: [
                    { role: 'system', content: 'You are an expert email copywriter specializing in cold outreach for B2B services.' },
                    { role: 'user', content: prompt }
                ],
                temperature: 0.7,
                max_tokens: 300
            });

            const enhancedEmail = response.choices[0].message.content.trim();

            logger.info('Email enhanced with AI', { 
                module: 'EmailPersonalization',
                prospectEmail: prospect.email
            });

            return enhancedEmail;
        } catch (error) {
            logger.error('Error enhancing email with AI', { 
                module: 'EmailPersonalization',
                error: error.message
            });
            return baseEmail;
        }
    }

    /**
     * Generate personalized subject line
     */
    async generateSubjectLine(prospect, template) {
        const baseSubject = this.replaceVariables(template.subject_template, prospect);

        if (!this.openai) {
            return baseSubject;
        }

        try {
            const prompt = `Create a compelling email subject line for a cold outreach email.

PROSPECT: ${prospect.first_name} at ${prospect.company_name} (${prospect.industry || 'eCommerce'})

BASE SUBJECT: ${baseSubject}

REQUIREMENTS:
- 40-50 characters max
- Specific to their company
- Curiosity-driven
- Not clickbait
- Professional tone

Return ONLY the subject line, nothing else.`;

            const response = await this.openai.chat.completions.create({
                model: config.openai.model,
                messages: [{ role: 'user', content: prompt }],
                temperature: 0.8,
                max_tokens: 50
            });

            return response.choices[0].message.content.trim().replace(/^["']|["']$/g, '');
        } catch (error) {
            logger.error('Error generating subject line', { 
                module: 'EmailPersonalization',
                error: error.message
            });
            return baseSubject;
        }
    }

    /**
     * Create personalized email for prospect
     */
    async createPersonalizedEmail(prospect, templateType = null) {
        try {
            // Get template
            const template = templateType 
                ? this.getTemplate(templateType)
                : this.getBestTemplate();

            if (!template) {
                throw new Error('No email template found');
            }

            // Generate additional context data
            const additionalData = {
                similarBrand: `a ${prospect.industry || 'similar'} brand`,
                competitor: `another ${prospect.industry || 'eCommerce'} store`,
                recentAction: prospect.recent_hiring ? 'expanded your team' : 
                             prospect.recent_product_launch ? 'launched new products' : 
                             'grown your business',
                timeframe: '3 weeks'
            };

            // Replace variables in template
            let emailBody = this.replaceVariables(template.body_template, prospect, additionalData);

            // Enhance with AI if available
            emailBody = await this.enhanceWithAI(emailBody, prospect);

            // Generate subject line
            const subjectLine = await this.generateSubjectLine(prospect, template);

            logger.info('Personalized email created', { 
                module: 'EmailPersonalization',
                prospectEmail: prospect.email,
                templateType: template.template_type
            });

            return {
                subjectLine,
                emailBody,
                templateId: template.id,
                templateType: template.template_type
            };
        } catch (error) {
            logger.error('Error creating personalized email', { 
                module: 'EmailPersonalization',
                error: error.message,
                prospectEmail: prospect.email
            });
            throw error;
        }
    }

    /**
     * Create follow-up email
     */
    async createFollowUpEmail(prospect, followupNumber = 1) {
        const followupTemplates = {
            1: {
                subject: `Re: Quick question about ${prospect.company_name}`,
                body: `${prospect.first_name},

Still thinking it's worth a chat?

${config.agent.yourName}`
            },
            2: {
                subject: `Last one - email revenue opportunity for ${prospect.company_name}`,
                body: `${prospect.first_name},

Last message on this—just want to make sure it wasn't missed.

If interested, let me know and I'll send case studies. If not interested, no worries.

${config.agent.yourName}`
            }
        };

        const template = followupTemplates[followupNumber] || followupTemplates[1];

        logger.info('Follow-up email created', { 
            module: 'EmailPersonalization',
            prospectEmail: prospect.email,
            followupNumber
        });

        return {
            subjectLine: template.subject,
            emailBody: template.body,
            templateId: null,
            templateType: 'followup'
        };
    }

    /**
     * Save email campaign to database
     */
    saveCampaign(prospectId, email, isFollowup = false, followupNumber = 0, parentCampaignId = null) {
        try {
            const stmt = this.db.prepare(`
                INSERT INTO email_campaigns (
                    prospect_id, template_id, subject_line, email_body,
                    is_followup, followup_number, parent_campaign_id
                ) VALUES (?, ?, ?, ?, ?, ?, ?)
            `);

            const result = stmt.run(
                prospectId,
                email.templateId,
                email.subjectLine,
                email.emailBody,
                isFollowup ? 1 : 0,
                followupNumber,
                parentCampaignId
            );

            logger.info('Email campaign saved', { 
                module: 'EmailPersonalization',
                campaignId: result.lastInsertRowid,
                prospectId
            });

            return result.lastInsertRowid;
        } catch (error) {
            logger.error('Error saving email campaign', { 
                module: 'EmailPersonalization',
                error: error.message,
                prospectId
            });
            return null;
        }
    }
}

export default EmailPersonalization;
