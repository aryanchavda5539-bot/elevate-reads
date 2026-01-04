import nodemailer from 'nodemailer';
import { config } from '../config/index.js';

let transporter = null;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport(config.email.smtp);
  }
  return transporter;
}

export async function sendEmail(to, subject, body, prospectName) {
  try {
    const transport = getTransporter();

    const mailOptions = {
      from: `${config.email.fromName} <${config.email.from}>`,
      to,
      subject,
      text: body,
      html: body.replace(/\n/g, '<br>'),
      headers: {
        'X-Lead-Generation': 'true',
        'X-Prospect-Name': prospectName,
      },
    };

    const info = await transport.sendMail(mailOptions);
    console.log(`[Email] Sent to ${to}: ${info.messageId}`);

    return {
      success: true,
      messageId: info.messageId,
      sentAt: new Date(),
    };
  } catch (error) {
    console.error(`[Email] Failed to send to ${to}:`, error.message);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function verifyEmailConnection() {
  try {
    const transport = getTransporter();
    await transport.verify();
    console.log('[Email] SMTP connection verified');
    return true;
  } catch (error) {
    console.error('[Email] SMTP verification failed:', error.message);
    return false;
  }
}

export function generateUnsubscribeLink(email) {
  const encoded = Buffer.from(email).toString('base64');
  return `${config.agency.website}/unsubscribe?email=${encoded}`;
}

export function addEmailFooter(body, prospectEmail) {
  const unsubscribeLink = generateUnsubscribeLink(prospectEmail);

  return `${body}

---
${config.agency.name}
${config.agency.website || ''}

Not interested? ${unsubscribeLink}`;
}
