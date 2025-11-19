import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { logger } from '../core/logger/winston.logger';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    try {
      await this.$connect();
      logger.info('Connected to Database');
    } catch (error) {
      logger.error('Failed to connect to Database', error);
      throw error;
    }
  }

  async onModuleDestroy() {
    try {
      await this.$disconnect();
      logger.info('Disconnected from Database');
    } catch (error) {
      logger.error('Failed to disconnect from Database', error);
    }
  }
}
