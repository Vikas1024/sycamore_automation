import dotenv from 'dotenv';
import path from 'path';

const environment = process.env.ENV || 'dev';

const envFile = path.resolve(
  process.cwd(),
  'config',
  `.env.${environment}`,
);

dotenv.config({ path: envFile });

function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(
      `Required environment variable "${name}" is not defined.`,
    );
  }

  return value;
}

export const config = {
  environment,

  uiBaseUrl: getRequiredEnv('BASE_URL'),

  apiBaseUrl: getRequiredEnv('API_BASE_URL'),

  authUsername: getRequiredEnv('AUTH_USERNAME'),

  authPassword: getRequiredEnv('AUTH_PASSWORD'),
};