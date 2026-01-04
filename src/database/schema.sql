-- Prospects Table
CREATE TABLE IF NOT EXISTS prospects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT,
    email TEXT UNIQUE NOT NULL,
    company_name TEXT NOT NULL,
    company_website TEXT,
    linkedin_profile TEXT,
    title TEXT,
    
    -- Company Details
    industry TEXT,
    revenue_estimate TEXT,
    employee_count INTEGER,
    company_age INTEGER,
    location TEXT,
    email_subscribers INTEGER,
    platform TEXT, -- Shopify, WooCommerce, etc.
    
    -- Enrichment Data
    recent_hiring BOOLEAN DEFAULT 0,
    recent_product_launch BOOLEAN DEFAULT 0,
    recent_funding BOOLEAN DEFAULT 0,
    linkedin_activity TEXT,
    social_media_data TEXT, -- JSON
    
    -- Status Tracking
    status TEXT DEFAULT 'cold', -- cold, contacted, warm, hot, meeting, client, not_interested
    confidence_score INTEGER DEFAULT 0,
    
    -- Timestamps
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_contacted_at DATETIME,
    
    -- Flags
    is_qualified BOOLEAN DEFAULT 1,
    is_disqualified BOOLEAN DEFAULT 0,
    disqualification_reason TEXT
);

-- Email Campaigns Table
CREATE TABLE IF NOT EXISTS email_campaigns (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    prospect_id INTEGER NOT NULL,
    template_id INTEGER NOT NULL,
    subject_line TEXT NOT NULL,
    email_body TEXT NOT NULL,
    
    -- Sending Details
    sent_at DATETIME,
    scheduled_for DATETIME,
    is_sent BOOLEAN DEFAULT 0,
    
    -- Engagement Tracking
    opened_at DATETIME,
    clicked_at DATETIME,
    replied_at DATETIME,
    is_opened BOOLEAN DEFAULT 0,
    is_clicked BOOLEAN DEFAULT 0,
    is_replied BOOLEAN DEFAULT 0,
    
    -- Performance
    open_count INTEGER DEFAULT 0,
    click_count INTEGER DEFAULT 0,
    
    -- Follow-up Tracking
    is_followup BOOLEAN DEFAULT 0,
    followup_number INTEGER DEFAULT 0,
    parent_campaign_id INTEGER,
    
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (prospect_id) REFERENCES prospects(id),
    FOREIGN KEY (parent_campaign_id) REFERENCES email_campaigns(id)
);

-- Email Replies Table
CREATE TABLE IF NOT EXISTS email_replies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    campaign_id INTEGER NOT NULL,
    prospect_id INTEGER NOT NULL,
    
    -- Reply Content
    reply_text TEXT NOT NULL,
    reply_subject TEXT,
    
    -- Classification
    sentiment TEXT, -- interested, objection, not_interested
    confidence_score INTEGER,
    
    -- Extracted Information
    budget_mentioned BOOLEAN DEFAULT 0,
    budget_amount TEXT,
    timeline_mentioned BOOLEAN DEFAULT 0,
    timeline_text TEXT,
    pain_points TEXT, -- JSON array
    
    -- Routing
    is_hot_lead BOOLEAN DEFAULT 0,
    human_notified BOOLEAN DEFAULT 0,
    human_notified_at DATETIME,
    
    received_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    processed_at DATETIME,
    
    FOREIGN KEY (campaign_id) REFERENCES email_campaigns(id),
    FOREIGN KEY (prospect_id) REFERENCES prospects(id)
);

-- Email Templates Table
CREATE TABLE IF NOT EXISTS email_templates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    template_type TEXT NOT NULL, -- direct_problem, social_proof, value_first
    subject_template TEXT NOT NULL,
    body_template TEXT NOT NULL,
    
    -- Performance Metrics
    times_sent INTEGER DEFAULT 0,
    times_opened INTEGER DEFAULT 0,
    times_replied INTEGER DEFAULT 0,
    open_rate REAL DEFAULT 0,
    reply_rate REAL DEFAULT 0,
    
    is_active BOOLEAN DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Analytics Table
CREATE TABLE IF NOT EXISTS analytics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date DATE NOT NULL UNIQUE,
    
    -- Outreach Metrics
    emails_sent INTEGER DEFAULT 0,
    emails_opened INTEGER DEFAULT 0,
    emails_clicked INTEGER DEFAULT 0,
    emails_replied INTEGER DEFAULT 0,
    
    -- Engagement Rates
    open_rate REAL DEFAULT 0,
    click_rate REAL DEFAULT 0,
    reply_rate REAL DEFAULT 0,
    
    -- Pipeline Metrics
    cold_prospects INTEGER DEFAULT 0,
    warm_leads INTEGER DEFAULT 0,
    hot_leads INTEGER DEFAULT 0,
    meetings_scheduled INTEGER DEFAULT 0,
    deals_closed INTEGER DEFAULT 0,
    
    -- Performance
    bounce_rate REAL DEFAULT 0,
    spam_rate REAL DEFAULT 0,
    unsubscribe_rate REAL DEFAULT 0,
    
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- System Logs Table
CREATE TABLE IF NOT EXISTS system_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    log_level TEXT NOT NULL, -- info, warning, error
    module TEXT NOT NULL,
    message TEXT NOT NULL,
    metadata TEXT, -- JSON
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create Indexes for Performance
CREATE INDEX IF NOT EXISTS idx_prospects_status ON prospects(status);
CREATE INDEX IF NOT EXISTS idx_prospects_email ON prospects(email);
CREATE INDEX IF NOT EXISTS idx_campaigns_prospect ON email_campaigns(prospect_id);
CREATE INDEX IF NOT EXISTS idx_campaigns_sent ON email_campaigns(is_sent, sent_at);
CREATE INDEX IF NOT EXISTS idx_replies_prospect ON email_replies(prospect_id);
CREATE INDEX IF NOT EXISTS idx_replies_hot_lead ON email_replies(is_hot_lead);
CREATE INDEX IF NOT EXISTS idx_analytics_date ON analytics(date);
