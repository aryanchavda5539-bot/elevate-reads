import winston from 'winston';
import { getDatabase } from '../database/init.js';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),
    }),
  ],
});

// Log to database as well
export function logToDatabase(level, module, message, details = null) {
  try {
    const db = getDatabase();
    const stmt = db.prepare(`
      INSERT INTO system_logs (log_level, module, message, details)
      VALUES (?, ?, ?, ?)
    `);
    
    stmt.run(level, module, message, details ? JSON.stringify(details) : null);
  } catch (error) {
    logger.error('Failed to log to database:', error);
  }
}

// Enhanced logger with database logging
export const log = {
  info: (module, message, details) => {
    logger.info(`[${module}] ${message}`, details);
    logToDatabase('info', module, message, details);
  },
  warn: (module, message, details) => {
    logger.warn(`[${module}] ${message}`, details);
    logToDatabase('warning', module, message, details);
  },
  error: (module, message, details) => {
    logger.error(`[${module}] ${message}`, details);
    logToDatabase('error', module, message, details);
  },
};

export default log;
