// import { defineConfig } from 'drizzle-kit';

// export default defineConfig({
//   schema: './src/db/schema.ts',
//   out: './drizzle',
//   dialect: 'postgresql',
//   dbCredentials: { url: process.env.DATABASE_URL! },
// });
import { defineConfig } from 'drizzle-kit';
import { loadEnvConfig } from '@next/env';

// This loads your .env.local file so Drizzle can find the DATABASE_URL
loadEnvConfig(process.cwd());

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is missing in .env.local');
}

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: { 
    url: process.env.DATABASE_URL 
  },
});