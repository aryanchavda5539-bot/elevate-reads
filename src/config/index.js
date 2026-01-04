import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

export const config = {
  // AI Configuration
  openai: {
    apiKey: process.env.OPENAI_API_KEY,
    model: 'gpt-4-turbo-preview',
  },

  // Email Configuration
  email: {
    smtp: {
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    },
    from: {
      name: process.env.EMAIL_FROM_NAME || 'Your Name',
      address: process.env.EMAIL_FROM_ADDRESS,
    },
  },

  // Lead Research APIs
  apis: {
    clay: {
      apiKey: process.env.CLAY_API_KEY,
      baseUrl: 'https://api.clay.com/v1',
    },
    hunter: {
      apiKey: process.env.HUNTER_API_KEY,
      baseUrl: 'https://api.hunter.io/v2',
    },
    apollo: {
      apiKey: process.env.APOLLO_API_KEY,
      baseUrl: 'https://api.apollo.io/v1',
    },
  },

  // Notification Services
  notifications: {
    slack: {
      webhookUrl: process.env.SLACK_WEBHOOK_URL,
    },
    notion: {
      apiKey: process.env.NOTION_API_KEY,
      databaseId: process.env.NOTION_DATABASE_ID,
    },
  },

  // Agency Configuration
  agency: {
    name: process.env.AGENCY_NAME || 'Elevate Reads',
    website: process.env.AGENCY_WEBSITE || 'https://yourwebsite.com',
    calendarLink: process.env.CALENDAR_LINK || 'https://calendly.com/yourname',
  },

  // Operational Settings
  operations: {
    maxEmailsPerDay: parseInt(process.env.MAX_EMAILS_PER_DAY) || 20,
    emailSendStartHour: parseInt(process.env.EMAIL_SEND_START_HOUR) || 9,
    emailSendEndHour: parseInt(process.env.EMAIL_SEND_END_HOUR) || 14,
    followUpDay1: parseInt(process.env.FOLLOW_UP_DAY_1) || 5,
    followUpDay2: parseInt(process.env.FOLLOW_UP_DAY_2) || 8,
    reContactDays: parseInt(process.env.RE_CONTACT_DAYS) || 180,
  },

  // Database
  database: {
    path: process.env.DATABASE_PATH || './data/leads.db',
  },

  // Server
  server: {
    port: parseInt(process.env.PORT) || 3000,
    env: process.env.NODE_ENV || 'development',
  },

  // Ideal Client Profile
  icp: {
    revenue: {
      min: 200000,
      max: 2000000,
    },
    employees: {
      min: 2,
      max: 15,
    },
    companyAge: {
      min: 1,
      max: 5,
    },
    emailSubscribers: {
      min: 5000,
    },
    platforms: ['Shopify', 'WooCommerce', 'Custom eCommerce'],
    industries: [
      'Fashion',
      'Beauty',
      'Health',
      'Supplements',
      'Skincare',
      'Fitness',
      'Home & Living',
    ],
    locations: ['US', 'UK', 'Canada', 'Australia'],
    titles: [
      'Founder',
      'Owner',
      'Head of Marketing',
      'Marketing Manager',
      'CMO',
      'CEO',
    ],
  },
};

export default config;
