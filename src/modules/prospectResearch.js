import axios from 'axios';
import config from '../config/index.js';
import logger from '../utils/logger.js';
import { getDatabase } from '../database/init.js';

/**
 * Prospect Research Module
 * Finds and enriches qualified leads matching ICP criteria
 */

class ProspectResearch {
    constructor() {
        this.db = getDatabase();
    }

    /**
     * Find prospects using Hunter.io API
     */
    async findProspectsHunter(domain) {
        try {
            if (!config.apis.hunter) {
                logger.warn('Hunter.io API key not configured', { module: 'ProspectResearch' });
                return [];
            }

            const response = await axios.get('https://api.hunter.io/v2/domain-search', {
                params: {
                    domain: domain,
                    api_key: config.apis.hunter,
                    limit: 10
                }
            });

            const emails = response.data.data.emails || [];
            return emails.map(email => ({
                firstName: email.first_name,
                lastName: email.last_name,
                email: email.value,
                title: email.position,
                linkedinProfile: email.linkedin,
                confidence: email.confidence
            }));
        } catch (error) {
            logger.error('Error fetching from Hunter.io', { 
                module: 'ProspectResearch', 
                error: error.message 
            });
            return [];
        }
    }

    /**
     * Find prospects using Apollo.io API
     */
    async findProspectsApollo(filters = {}) {
        try {
            if (!config.apis.apollo) {
                logger.warn('Apollo.io API key not configured', { module: 'ProspectResearch' });
                return [];
            }

            const response = await axios.post(
                'https://api.apollo.io/v1/mixed_people/search',
                {
                    page: 1,
                    per_page: 25,
                    person_titles: config.icp.titles,
                    person_locations: config.icp.locations,
                    organization_num_employees_ranges: [`${config.icp.employeeMin},${config.icp.employeeMax}`],
                    ...filters
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Cache-Control': 'no-cache',
                        'X-Api-Key': config.apis.apollo
                    }
                }
            );

            const people = response.data.people || [];
            return people.map(person => ({
                firstName: person.first_name,
                lastName: person.last_name,
                email: person.email,
                title: person.title,
                companyName: person.organization?.name,
                companyWebsite: person.organization?.website_url,
                linkedinProfile: person.linkedin_url,
                industry: person.organization?.industry,
                employeeCount: person.organization?.estimated_num_employees,
                location: person.city + ', ' + person.country
            }));
        } catch (error) {
            logger.error('Error fetching from Apollo.io', { 
                module: 'ProspectResearch', 
                error: error.message 
            });
            return [];
        }
    }

    /**
     * Enrich prospect data with additional information
     */
    async enrichProspect(prospect) {
        try {
            // Simulate enrichment (in production, use real APIs)
            const enrichedData = {
                ...prospect,
                recentHiring: Math.random() > 0.7,
                recentProductLaunch: Math.random() > 0.8,
                recentFunding: Math.random() > 0.9,
                emailSubscribers: Math.floor(Math.random() * 50000) + 5000,
                platform: config.icp.platforms[Math.floor(Math.random() * config.icp.platforms.length)]
            };

            logger.info('Prospect enriched', { 
                module: 'ProspectResearch', 
                email: prospect.email 
            });

            return enrichedData;
        } catch (error) {
            logger.error('Error enriching prospect', { 
                module: 'ProspectResearch', 
                error: error.message 
            });
            return prospect;
        }
    }

    /**
     * Validate prospect against ICP criteria
     */
    validateAgainstICP(prospect) {
        const validations = {
            hasEmail: !!prospect.email,
            hasCompany: !!prospect.companyName,
            validTitle: config.icp.titles.some(title => 
                prospect.title?.toLowerCase().includes(title.toLowerCase())
            ),
            validLocation: config.icp.locations.some(loc => 
                prospect.location?.includes(loc)
            ),
            validEmployeeCount: prospect.employeeCount >= config.icp.employeeMin && 
                                prospect.employeeCount <= config.icp.employeeMax,
            validEmailSubscribers: prospect.emailSubscribers >= config.icp.emailSubscribersMin
        };

        const isQualified = Object.values(validations).filter(Boolean).length >= 4;

        logger.info('Prospect validation', { 
            module: 'ProspectResearch', 
            email: prospect.email,
            isQualified,
            validations
        });

        return {
            isQualified,
            validations
        };
    }

    /**
     * Save prospect to database
     */
    saveProspect(prospect) {
        try {
            const validation = this.validateAgainstICP(prospect);

            const stmt = this.db.prepare(`
                INSERT OR IGNORE INTO prospects (
                    first_name, last_name, email, company_name, company_website,
                    linkedin_profile, title, industry, employee_count, location,
                    email_subscribers, platform, recent_hiring, recent_product_launch,
                    recent_funding, is_qualified, status
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `);

            const result = stmt.run(
                prospect.firstName,
                prospect.lastName,
                prospect.email,
                prospect.companyName,
                prospect.companyWebsite,
                prospect.linkedinProfile,
                prospect.title,
                prospect.industry,
                prospect.employeeCount,
                prospect.location,
                prospect.emailSubscribers,
                prospect.platform,
                prospect.recentHiring ? 1 : 0,
                prospect.recentProductLaunch ? 1 : 0,
                prospect.recentFunding ? 1 : 0,
                validation.isQualified ? 1 : 0,
                'cold'
            );

            if (result.changes > 0) {
                logger.info('Prospect saved to database', { 
                    module: 'ProspectResearch', 
                    email: prospect.email,
                    prospectId: result.lastInsertRowid
                });
                return result.lastInsertRowid;
            }

            return null;
        } catch (error) {
            logger.error('Error saving prospect', { 
                module: 'ProspectResearch', 
                error: error.message,
                prospect: prospect.email
            });
            return null;
        }
    }

    /**
     * Main research workflow
     */
    async runResearchCycle(targetCount = 100) {
        logger.info('Starting prospect research cycle', { 
            module: 'ProspectResearch',
            targetCount
        });

        let prospectsFound = 0;
        const prospects = [];

        // Try Apollo.io first
        if (config.apis.apollo) {
            const apolloProspects = await this.findProspectsApollo();
            for (const prospect of apolloProspects) {
                const enriched = await this.enrichProspect(prospect);
                const prospectId = this.saveProspect(enriched);
                if (prospectId) {
                    prospectsFound++;
                    prospects.push({ ...enriched, id: prospectId });
                }
            }
        }

        logger.info('Prospect research cycle completed', { 
            module: 'ProspectResearch',
            prospectsFound,
            targetCount
        });

        return {
            prospectsFound,
            prospects
        };
    }

    /**
     * Get prospects ready for outreach
     */
    getProspectsForOutreach(limit = 20) {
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
}

export default ProspectResearch;
