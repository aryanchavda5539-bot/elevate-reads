import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, '../../data/leads.db');
const SCHEMA_PATH = path.join(__dirname, 'schema.sql');

// Ensure data directory exists
const dataDir = path.dirname(DB_PATH);
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize database
export function initDatabase() {
    const db = new Database(DB_PATH);
    
    // Enable foreign keys
    db.pragma('foreign_keys = ON');
    
    // Read and execute schema
    const schema = fs.readFileSync(SCHEMA_PATH, 'utf8');
    db.exec(schema);
    
    // Insert default email templates
    insertDefaultTemplates(db);
    
    console.log('✅ Database initialized successfully');
    
    return db;
}

function insertDefaultTemplates(db) {
    const templates = [
        {
            name: 'Direct Problem Recognition',
            template_type: 'direct_problem',
            subject_template: '[COMPANY]\'s abandoned cart recovery opportunity',
            body_template: `Hi [FIRST_NAME],

Just visited [COMPANY_WEBSITE] and your products look incredible—the quality is obvious from the first look.

One quick observation I made: Most stores like yours leave 20-30% of purchase intent on the table because their abandoned cart emails are generic ("complete your purchase") instead of behavioral.

We recently helped a [SIMILAR_BRAND_IN_NICHE] recover $47K in lost revenue over 6 months using 3 specific email sequences (takes 2 weeks to set up).

Worth exploring if similar results are possible for [COMPANY]?

[YOUR_NAME]`
        },
        {
            name: 'Social Proof + Results Focus',
            template_type: 'social_proof',
            subject_template: 'How [COMPETITOR] went from $12K to $35K/month in email revenue',
            body_template: `Hi [FIRST_NAME],

Been working with [COMPETITOR_IN_NICHE] on their email strategy and just hit a milestone—they're now doing $35K/month in email-driven revenue.

Thought it might be relevant for [COMPANY] too, since you're in the same space with similar customer base.

Here's what we typically do in [NICHE]:
1. Audit current email performance
2. Design 3-5 high-converting sequences
3. Integrate with Shopify
4. Track results weekly

Most clients see 25-40% revenue lift within 90 days.

Curious if worth a conversation?

[YOUR_NAME]`
        },
        {
            name: 'Value-First Approach',
            template_type: 'value_first',
            subject_template: 'Quick question about [COMPANY]\'s email strategy',
            body_template: `Hi [FIRST_NAME],

I noticed you recently [RECENT_ACTION] at [COMPANY], which is great signal.

Here's what I also noticed: Your email strategy seems like it's on the back burner (last email was [TIMEFRAME] ago, no segmentation visible).

Most brands in [NICHE] lose 20-30% of revenue this way. We specialize in recovering that—our clients typically add $10K-$50K/month in email revenue.

Worth a quick call to see if similar results are possible?

[YOUR_NAME]`
        }
    ];
    
    const insert = db.prepare(`
        INSERT OR IGNORE INTO email_templates (name, template_type, subject_template, body_template)
        VALUES (?, ?, ?, ?)
    `);
    
    for (const template of templates) {
        insert.run(
            template.name,
            template.template_type,
            template.subject_template,
            template.body_template
        );
    }
    
    console.log('✅ Default email templates inserted');
}

export function getDatabase() {
    if (!fs.existsSync(DB_PATH)) {
        return initDatabase();
    }
    const db = new Database(DB_PATH);
    db.pragma('foreign_keys = ON');
    return db;
}

// Run initialization if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
    initDatabase();
}
