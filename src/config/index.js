import dotenv from 'dotenv';
dotenv.config();

export const config = {
  apiKeys: {
    anthropic: process.env.ANTHROPIC_API_KEY,
    clay: process.env.CLAY_API_KEY,
    apollo: process.env.APOLLO_API_KEY,
    hunter: process.env.HUNTER_API_KEY,
    notion: process.env.NOTION_API_KEY,
  },
  email: {
    smtp: {
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    },
    from: process.env.EMAIL_FROM,
    fromName: process.env.EMAIL_FROM_NAME,
  },
  slack: {
    webhookUrl: process.env.SLACK_WEBHOOK_URL,
  },
  notion: {
    databaseId: process.env.NOTION_DATABASE_ID,
  },
  calendar: {
    link: process.env.CALENDAR_LINK,
  },
  limits: {
    dailyEmailLimit: parseInt(process.env.DAILY_EMAIL_LIMIT || '20'),
    sendingTimezone: process.env.SENDING_TIMEZONE || 'America/New_York',
    followUpDay1: parseInt(process.env.FOLLOW_UP_DAY_1 || '5'),
    followUpDay2: parseInt(process.env.FOLLOW_UP_DAY_2 || '8'),
    reContactWindowDays: parseInt(process.env.RE_CONTACT_WINDOW_DAYS || '180'),
  },
  agency: {
    name: process.env.AGENCY_NAME || 'Elevate Reads',
    website: process.env.AGENCY_WEBSITE,
    yourName: process.env.YOUR_NAME,
  },
  icp: {
    platforms: ['Shopify', 'WooCommerce', 'Custom eCommerce'],
    revenueMin: 200000,
    revenueMax: 2000000,
    employeeCountMin: 2,
    employeeCountMax: 15,
    companyAgeMin: 1,
    companyAgeMax: 5,
    locations: ['US', 'UK', 'Canada', 'Australia'],
    industries: ['Fashion', 'Beauty', 'Health/Supplements', 'Skincare', 'Fitness', 'Home & Living'],
    emailSubscribersMin: 5000,
  },
};

export function validateConfig() {
  const required = [
    'apiKeys.anthropic',
    'email.from',
    'email.fromName',
    'agency.name',
    'agency.yourName',
  ];

  const missing = required.filter(key => {
    const value = key.split('.').reduce((obj, k) => obj?.[k], config);
    return !value;
  });

  if (missing.length > 0) {
    console.warn(`Missing configuration: ${missing.join(', ')}`);
    console.warn('Some features may not work correctly. Check your .env file.');
  }

  return missing.length === 0;
}
