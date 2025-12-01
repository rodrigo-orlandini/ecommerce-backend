import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../prisma/generated/client';
import { execSync } from 'node:child_process';

export const setup = () => {
  const connectionString = process.env.TEST_DATABASE_URL;

  if (!connectionString) {
    throw new Error('TEST_DATABASE_URL is not set');
  }

  if (!connectionString.includes('localhost')) {
    throw new Error('TEST_DATABASE_URL is not a local database');
  }

  execSync('npx prisma migrate reset --force', {
    env: {
      ...process.env,
      DATABASE_URL: connectionString,
    },
    stdio: 'inherit',
  });

  const adapter = new PrismaPg({ connectionString });
  const prisma = new PrismaClient({ adapter });

  return {
    prisma,
    baseUrl: `http://localhost:${process.env.PORT ?? 8000}`,
  };
};
