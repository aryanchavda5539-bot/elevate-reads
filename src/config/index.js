import dotenv from 'dotenv';
dotenv.config();

export const config = {
    // AI Configuration
    openai: {
        apiKey: process.env.OPENAI_API_KEY,
        model: 'gpt-4-turbo-preview'
    },
    
    // Email Configuration
    email: {
        smtp: {
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: parseInt(process.env.SMTP_PORT) || 587,
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        },
        from: process.env.EMAIL_FROM,
        fromName: process.env.EMAIL_FROM_NAME
    },
    
    // Lead Research APIs
    apis: {
        clay: process.env.CLAY_API_KEY,
        hunter: process.env.HUNTER_API_KEY,
        apollo: process.env.APOLLO_API_KEY
    },
    
    // Notification Services
    notifications: {
        slackWebhook: process.env.SLACK_WEBHOOK_URL,
        notionApiKey: process.env.NOTION_API_KEY,
        notionDatabaseId: process.env.NOTION_DATABASE_ID
    },
    
    // Agent Configuration
    agent: {
        agencyName: process.env.AGENCY_NAME || 'Elevate Reads',
        calendarLink: process.env.CALENDAR_LINK,
        companyWebsite: process.env.COMPANY_WEBSITE,
        yourName: process.env.YOUR_NAME
    },
    
    // Sending Limits
    limits: {
        maxEmailsPerDay: parseInt(process.env.MAX_EMAILS_PER_DAY) || 20,
        sendStartHour: parseInt(process.env.EMAIL_SEND_START_HOUR) || 9,
        sendEndHour: parseInt(process.env.EMAIL_SEND_END_HOUR) || 14
    },
    
    // Follow-up Configuration
    followup: {
        day1: parseInt(process.env.FOLLOWUP_DAY_1) || 5,
        day2: parseInt(process.env.FOLLOWUP_DAY_2) || 8,
        recontactDays: parseInt(process.env.RECONTACT_DAYS) || 180
    },
    
    // Server Configuration
    server: {
        port: parseInt(process.env.PORT) || 3000,
        env: process.env.NODE_ENV || 'development'
    },
    
    // Ideal Client Profile
    icp: {
        revenueMin: 200000,
        revenueMax: 2000000,
        employeeMin: 2,
        employeeMax: 15,
        companyAgeMin: 1,
        companyAgeMax: 5,
        emailSubscribersMin: 5000,
        platforms: ['Shopify', 'WooCommerce', 'Custom eCommerce'],
        industries: ['Fashion', 'Beauty', 'Health', 'Supplements', 'Skincare', 'Fitness', 'Home & Living'],
        locations: ['US', 'UK', 'Canada', 'Australia'],
        titles: ['Founder', 'Owner', 'Head of Marketing', 'Marketing Manager', 'CEO', 'CMO']
    }
};

export default config;
