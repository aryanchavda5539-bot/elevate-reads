import axios from 'axios';
import { config } from '../config/index.js';

export async function sendSlackNotification(message, isUrgent = false) {
  if (!config.slack.webhookUrl) {
    console.log('[Slack] No webhook configured, skipping notification');
    return;
  }

  try {
    const emoji = isUrgent ? ':fire:' : ':bell:';
    await axios.post(config.slack.webhookUrl, {
      text: `${emoji} ${message}`,
      username: 'Lead Generation Agent',
    });
    console.log('[Slack] Notification sent successfully');
  } catch (error) {
    console.error('[Slack] Failed to send notification:', error.message);
  }
}

export async function sendHotLeadAlert(prospect, reply) {
  const message = `🔥 *HOT LEAD DETECTED*\n\n` +
    `*Prospect:* ${prospect.first_name} ${prospect.last_name || ''}\n` +
    `*Company:* ${prospect.company}\n` +
    `*Email:* ${prospect.email}\n` +
    `*Website:* ${prospect.website || 'N/A'}\n` +
    `*LinkedIn:* ${prospect.linkedin_url || 'N/A'}\n\n` +
    `*Reply:*\n"${reply.content}"\n\n` +
    `*Confidence:* ${(reply.confidence_score * 100).toFixed(0)}%\n` +
    `*Action Required:* Follow up within 24 hours!`;

  await sendSlackNotification(message, true);
}

export async function sendDailyDigest(stats) {
  const message = `📊 *Daily Lead Generation Report*\n\n` +
    `*Outreach:*\n` +
    `• Emails sent: ${stats.emailsSent}\n` +
    `• Open rate: ${stats.openRate}%\n` +
    `• Reply rate: ${stats.replyRate}%\n\n` +
    `*Engagement:*\n` +
    `• Hot leads: ${stats.hotLeads}\n` +
    `• Warm leads: ${stats.warmLeads}\n` +
    `• Meetings scheduled: ${stats.meetingsScheduled}\n\n` +
    `*Pipeline:*\n` +
    `• Active prospects: ${stats.activeProspects}\n` +
    `• Total pipeline value: $${stats.pipelineValue}`;

  await sendSlackNotification(message);
}
