// src/core/logger/winston.logger.ts
import 'winston-daily-rotate-file';
import * as winston from 'winston';
import * as path from 'path';
import * as fs from 'fs';

const isProduction = process.env.NODE_ENV === 'production';
const logDir = path.join(__dirname, '../../../logs');

// Create logs directory if it doesn't exist
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

const customFormat = winston.format.printf(({ timestamp, level, message }) => {
  return `${timestamp} [${level.toUpperCase()}]: ${message}`;
});

const dailyRotateFileTransport = new winston.transports.DailyRotateFile({
  filename: path.join(logDir, 'application-%DATE%.log'),
  datePattern: 'YYYY-MM-DD',
  zippedArchive: true,
  maxSize: '20m',
  maxFiles: '14d', // Keep logs for 14 days
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    customFormat,
  ),
});

const consoleTransport = new winston.transports.Console({
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    customFormat,
  ),
});

// Create the logger instance (singleton)
export const logger = winston.createLogger({
  level: isProduction ? 'info' : 'debug',
  transports: [consoleTransport, dailyRotateFileTransport],
});

export const winstonConfig = {
  transports: [consoleTransport, dailyRotateFileTransport],
};
