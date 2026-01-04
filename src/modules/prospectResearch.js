import axios from 'axios';
import { getDatabase } from '../database/init.js';
import config from '../config/index.js';
import log from '../utils/logger.js';

/**
 * Prospect Research Module
 * Finds and enriches qualified leads matching ICP criteria
 */

export class ProspectResearch {
  constructor() {
    this.db = getDatabase(config.database.path);
  }

  /**
   * Find prospects using Hunter.io
   */
  async findProspectsHunter(domain) {
    try {
      if (!config.apis.hunter.apiKey) {
        log.warn('ProspectResearch', 'Hunter.io API key not configured');
        return [];
      }

      const response = await axios.get(`${config.apis.hunter.baseUrl}/domain-search`, {
        params: {
          domain: domain,
          api_key: config.apis.hunter.apiKey,
          limit: 10,
        },
      });

      return response.data.data.emails || [];
    } catch (error) {
      log.error('ProspectResearch', 'Hunter.io API error', { error: error.message });
      return [];
    }
  }

  /**
   * Find prospects using Apollo.io
   */
  async findProspectsApollo(filters) {
    try {
      if (!config.apis.apollo.apiKey) {
        log.warn('ProspectResearch', 'Apollo.io API key not configured');
        return [];
      }

      const response = await axios.post(
        `${config.apis.apollo.baseUrl}/mixed_people/search`,
        {
          person_titles: config.icp.titles,
          person_locations: config.icp.locations,
          organization_num_employees_ranges: [`${config.icp.employees.min},${config.icp.employees.max}`],
          ...filters,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-cache',
            'X-Api-Key': config.apis.apollo.apiKey,
          },
        }
      );

      return response.data.people || [];
    } catch (error) {
      log.error('ProspectResearch', 'Apollo.io API error', { error: error.message });
      return [];
    }
  }

  /**
   * Enrich prospect data with LinkedIn and company information
   */
  async enrichProspect(prospect) {
    try {
      // Simulate enrichment (in production, use actual APIs)
      const enrichedData = {
        ...prospect,
        recent_hiring: Math.random() > 0.7,
        recent_product_launch: Math.random() > 0.8,
        recent_funding: Math.random() > 0.9,
        linkedin_activity: 'Active in last 30 days',
        social_media_notes: 'Regular Instagram posts, growing following',
      };

      return enrichedData;
    } catch (error) {
      log.error('ProspectResearch', 'Enrichment error', { error: error.message });
      return prospect;
    }
  }

  /**
   * Check if prospect matches ICP criteria
   */
  matchesICP(prospect) {
    const checks = {
      revenue: true, // Would check if revenue data available
      employees: prospect.employee_count >= config.icp.employees.min && 
                 prospect.employee_count <= config.icp.employees.max,
      industry: config.icp.industries.includes(prospect.industry),
      location: config.icp.locations.some(loc => prospect.location?.includes(loc)),
      emailSubscribers: prospect.email_subscribers >= config.icp.emailSubscribers.min,
    };

    const isQualified = Object.values(checks).every(check => check === true);
    
    if (!isQualified) {
      log.info('ProspectResearch', 'Prospect disqualified', { 
        prospect: prospect.email, 
        checks 
      });
    }

    return isQualified;
  }

  /**
   * Save prospect to database
   */
  saveProspect(prospect) {
    try {
      const stmt = this.db.prepare(`
        INSERT INTO prospects (
          first_name, last_name, email, company_name, company_website,
          linkedin_profile, title, industry, revenue_estimate, employee_count,
          company_age, location, email_subscribers, platform,
          recent_hiring, recent_product_launch, recent_funding,
          linkedin_activity, social_media_notes, is_qualified
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(email) DO UPDATE SET
          updated_at = CURRENT_TIMESTAMP,
          linkedin_activity = excluded.linkedin_activity,
          social_media_notes = excluded.social_media_notes
      `);

      const result = stmt.run(
        prospect.first_name,
        prospect.last_name,
        prospect.email,
        prospect.company_name,
        prospect.company_website,
        prospect.linkedin_profile,
        prospect.title,
        prospect.industry,
        prospect.revenue_estimate,
        prospect.employee_count,
        prospect.company_age,
        prospect.location,
        prospect.email_subscribers,
        prospect.platform,
        prospect.recent_hiring ? 1 : 0,
        prospect.recent_product_launch ? 1 : 0,
        prospect.recent_funding ? 1 : 0,
        prospect.linkedin_activity,
        prospect.social_media_notes,
        prospect.is_qualified ? 1 : 0
      );

      log.info('ProspectResearch', 'Prospect saved', { 
        email: prospect.email,
        id: result.lastInsertRowid 
      });

      return result.lastInsertRowid;
    } catch (error) {
      log.error('ProspectResearch', 'Failed to save prospect', { 
        error: error.message,
        prospect: prospect.email 
      });
      return null;
    }
  }

  /**
   * Main workflow: Find and save qualified prospects
   */
  async findAndSaveProspects(count = 100) {
    log.info('ProspectResearch', `Starting prospect research for ${count} prospects`);

    const prospects = [];
    
    // Example: Generate sample prospects (in production, use real APIs)
    for (let i = 0; i < count; i++) {
      const sampleProspect = {
        first_name: `John${i}`,
        last_name: `Doe${i}`,
        email: `john.doe${i}@example-ecommerce-${i}.com`,
        company_name: `Fashion Brand ${i}`,
        company_website: `https://fashionbrand${i}.com`,
        linkedin_profile: `https://linkedin.com/in/johndoe${i}`,
        title: config.icp.titles[i % config.icp.titles.length],
        industry: config.icp.industries[i % config.icp.industries.length],
        revenue_estimate: '$500K-$1M',
        employee_count: 5 + (i % 10),
        company_age: 2 + (i % 3),
        location: config.icp.locations[i % config.icp.locations.length],
        email_subscribers: 5000 + (i * 100),
        platform: config.icp.platforms[i % config.icp.platforms.length],
      };

      // Enrich prospect
      const enriched = await this.enrichProspect(sampleProspect);
      
      // Check ICP match
      enriched.is_qualified = this.matchesICP(enriched);
      
      if (enriched.is_qualified) {
        // Save to database
        const prospectId = this.saveProspect(enriched);
        if (prospectId) {
          prospects.push({ ...enriched, id: prospectId });
        }
      }
    }

    log.info('ProspectResearch', `Research complete: ${prospects.length} qualified prospects saved`);
    return prospects;
  }

  /**
   * Get prospects ready for email outreach
   */
  getProspectsReadyForEmail(limit = 20) {
    const stmt = this.db.prepare(`
      SELECT * FROM prospects
      WHERE status = 'cold'
        AND is_qualified = 1
        AND last_contacted_at IS NULL
      ORDER BY created_at DESC
      LIMIT ?
    `);

    return stmt.all(limit);
  }

  /**
   * Get prospect by ID
   */
  getProspectById(id) {
    const stmt = this.db.prepare('SELECT * FROM prospects WHERE id = ?');
    return stmt.get(id);
  }

  /**
   * Update prospect status
   */
  updateProspectStatus(prospectId, status, confidenceScore = null) {
    const stmt = this.db.prepare(`
      UPDATE prospects
      SET status = ?, confidence_score = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `);

    stmt.run(status, confidenceScore, prospectId);
    log.info('ProspectResearch', 'Prospect status updated', { 
      prospectId, 
      status, 
      confidenceScore 
    });
  }
}

export default ProspectResearch;
