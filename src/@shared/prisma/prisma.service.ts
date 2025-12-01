import { Injectable } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../../prisma/generated/client';
import { ConfigService } from '@nestjs/config';
import { EnvironmentError } from '../error/environment-error';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor(config: ConfigService) {
    let connectionString = config.get('DATABASE_URL');

    if (process.env.NODE_ENV === 'test') {
      connectionString = config.get('TEST_DATABASE_URL');
    }

    if (!connectionString) {
      throw new EnvironmentError('DATABASE_URL');
    }

    const adapter = new PrismaPg({ connectionString });
    super({ adapter });

    console.log('[PRISMA] Connected to database at', connectionString);
  }
}
