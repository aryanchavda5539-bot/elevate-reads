import sqlite3 from 'sqlite3';
import { promisify } from 'util';

const db = new sqlite3.Database('./lead_generation.db');

const runAsync = promisify(db.run.bind(db));
const allAsync = promisify(db.all.bind(db));
const getAsync = promisify(db.get.bind(db));

export async function initializeDatabase() {
  await runAsync(`
    CREATE TABLE IF NOT EXISTS prospects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      first_name TEXT NOT NULL,
      last_name TEXT,
      email TEXT UNIQUE NOT NULL,
      company TEXT NOT NULL,
      website TEXT,
      linkedin_url TEXT,
      title TEXT,
      industry TEXT,
      company_size TEXT,
      revenue_estimate TEXT,
      email_subscribers INTEGER,
      platform TEXT,
      status TEXT DEFAULT 'cold',
      confidence_score REAL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await runAsync(`
    CREATE TABLE IF NOT EXISTS emails (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      prospect_id INTEGER NOT NULL,
      subject TEXT NOT NULL,
      body TEXT NOT NULL,
      template_used TEXT,
      sent_at DATETIME,
      opened_at DATETIME,
      clicked_at DATETIME,
      replied_at DATETIME,
      reply_content TEXT,
      reply_classification TEXT,
      sequence_number INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (prospect_id) REFERENCES prospects(id)
    )
  `);

  await runAsync(`
    CREATE TABLE IF NOT EXISTS replies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email_id INTEGER NOT NULL,
      prospect_id INTEGER NOT NULL,
      content TEXT NOT NULL,
      classification TEXT NOT NULL,
      confidence_score REAL,
      sentiment TEXT,
      pain_points TEXT,
      budget_signal TEXT,
      timeline_signal TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (email_id) REFERENCES emails(id),
      FOREIGN KEY (prospect_id) REFERENCES prospects(id)
    )
  `);

  await runAsync(`
    CREATE TABLE IF NOT EXISTS metrics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date DATE NOT NULL,
      emails_sent INTEGER DEFAULT 0,
      emails_opened INTEGER DEFAULT 0,
      emails_clicked INTEGER DEFAULT 0,
      emails_replied INTEGER DEFAULT 0,
      hot_leads INTEGER DEFAULT 0,
      warm_leads INTEGER DEFAULT 0,
      meetings_scheduled INTEGER DEFAULT 0,
      deals_closed INTEGER DEFAULT 0,
      open_rate REAL DEFAULT 0,
      reply_rate REAL DEFAULT 0,
      click_rate REAL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await runAsync(`
    CREATE TABLE IF NOT EXISTS follow_ups (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      prospect_id INTEGER NOT NULL,
      email_id INTEGER NOT NULL,
      scheduled_date DATETIME NOT NULL,
      sequence_number INTEGER NOT NULL,
      status TEXT DEFAULT 'pending',
      sent_at DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (prospect_id) REFERENCES prospects(id),
      FOREIGN KEY (email_id) REFERENCES emails(id)
    )
  `);

  console.log('Database initialized successfully');
}

export { db, runAsync, allAsync, getAsync };
