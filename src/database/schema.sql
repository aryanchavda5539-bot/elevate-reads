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
    platform TEXT,
    
    -- Enrichment Data
    recent_hiring BOOLEAN DEFAULT 0,
    recent_product_launch BOOLEAN DEFAULT 0,
    recent_funding BOOLEAN DEFAULT 0,
    linkedin_activity TEXT,
    social_media_notes TEXT,
    
    -- Status & Classification
    status TEXT DEFAULT 'cold', -- cold, warm, hot, meeting, client, not_interested
    confidence_score INTEGER DEFAULT 0,
    
    -- Tracking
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
    template_used TEXT NOT NULL,
    subject_line TEXT NOT NULL,
    email_body TEXT NOT NULL,
    personalization_data TEXT, -- JSON
    
    -- Sending Details
    sent_at DATETIME,
    scheduled_for DATETIME,
    send_status TEXT DEFAULT 'pending', -- pending, sent, failed, bounced
    
    -- Engagement Tracking
    opened_at DATETIME,
    clicked_at DATETIME,
    replied_at DATETIME,
    open_count INTEGER DEFAULT 0,
    click_count INTEGER DEFAULT 0,
    
    -- Follow-up Tracking
    is_follow_up BOOLEAN DEFAULT 0,
    follow_up_sequence INTEGER DEFAULT 0,
    parent_campaign_id INTEGER,
    
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (prospect_id) REFERENCES prospects(id),
    FOREIGN KEY (parent_campaign_id) REFERENCES email_campaigns(id)
);

-- Replies Table
CREATE TABLE IF NOT EXISTS replies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    prospect_id INTEGER NOT NULL,
    campaign_id INTEGER NOT NULL,
    
    -- Reply Content
    reply_text TEXT NOT NULL,
    reply_subject TEXT,
    
    -- Classification
    sentiment TEXT, -- interested, objection, not_interested
    confidence_score INTEGER,
    objection_type TEXT, -- budget, timing, fit, other
    
    -- Extracted Information
    budget_mentioned TEXT,
    timeline_mentioned TEXT,
    pain_points TEXT,
    questions_asked TEXT,
    
    -- Routing
    routed_to_human BOOLEAN DEFAULT 0,
    human_notified_at DATETIME,
    human_responded_at DATETIME,
    
    received_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (prospect_id) REFERENCES prospects(id),
    FOREIGN KEY (campaign_id) REFERENCES email_campaigns(id)
);

-- Meetings Table
CREATE TABLE IF NOT EXISTS meetings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    prospect_id INTEGER NOT NULL,
    reply_id INTEGER,
    
    -- Meeting Details
    scheduled_at DATETIME,
    meeting_type TEXT DEFAULT 'discovery', -- discovery, demo, closing
    meeting_status TEXT DEFAULT 'scheduled', -- scheduled, completed, cancelled, no_show
    
    -- Outcome
    outcome TEXT, -- interested, proposal_sent, closed_won, closed_lost
    deal_value DECIMAL(10, 2),
    close_probability INTEGER,
    notes TEXT,
    
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (prospect_id) REFERENCES prospects(id),
    FOREIGN KEY (reply_id) REFERENCES replies(id)
);

-- Analytics Table
CREATE TABLE IF NOT EXISTS analytics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date DATE NOT NULL UNIQUE,
    
    -- Outreach Metrics
    emails_sent INTEGER DEFAULT 0,
    emails_opened INTEGER DEFAULT 0,
    emails_clicked INTEGER DEFAULT 0,
    emails_bounced INTEGER DEFAULT 0,
    
    -- Engagement Metrics
    replies_received INTEGER DEFAULT 0,
    hot_leads INTEGER DEFAULT 0,
    warm_leads INTEGER DEFAULT 0,
    not_interested INTEGER DEFAULT 0,
    
    -- Conversion Metrics
    meetings_scheduled INTEGER DEFAULT 0,
    deals_closed INTEGER DEFAULT 0,
    revenue_generated DECIMAL(10, 2) DEFAULT 0,
    
    -- Performance Metrics
    open_rate DECIMAL(5, 2),
    reply_rate DECIMAL(5, 2),
    meeting_rate DECIMAL(5, 2),
    close_rate DECIMAL(5, 2),
    
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Template Performance Table
CREATE TABLE IF NOT EXISTS template_performance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    template_name TEXT NOT NULL,
    subject_line TEXT NOT NULL,
    
    -- Performance Metrics
    times_sent INTEGER DEFAULT 0,
    times_opened INTEGER DEFAULT 0,
    times_clicked INTEGER DEFAULT 0,
    times_replied INTEGER DEFAULT 0,
    
    -- Calculated Rates
    open_rate DECIMAL(5, 2),
    reply_rate DECIMAL(5, 2),
    
    last_used_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- System Logs Table
CREATE TABLE IF NOT EXISTS system_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    log_level TEXT NOT NULL, -- info, warning, error
    module TEXT NOT NULL,
    message TEXT NOT NULL,
    details TEXT, -- JSON
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for Performance
CREATE INDEX IF NOT EXISTS idx_prospects_status ON prospects(status);
CREATE INDEX IF NOT EXISTS idx_prospects_email ON prospects(email);
CREATE INDEX IF NOT EXISTS idx_campaigns_prospect ON email_campaigns(prospect_id);
CREATE INDEX IF NOT EXISTS idx_campaigns_sent_at ON email_campaigns(sent_at);
CREATE INDEX IF NOT EXISTS idx_replies_prospect ON replies(prospect_id);
CREATE INDEX IF NOT EXISTS idx_replies_sentiment ON replies(sentiment);
CREATE INDEX IF NOT EXISTS idx_analytics_date ON analytics(date);
