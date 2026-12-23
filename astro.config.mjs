import { defineConfig } from 'astro/config';

// On Vercel, the production domain comes from VERCEL_PROJECT_PRODUCTION_URL
// (set automatically). Set SITE in the Vercel project to override it, e.g.
// once a custom domain like https://msp.run is attached.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export default defineConfig({
  site: process.env.SITE ?? vercelUrl ?? 'https://example.com',
  base: process.env.BASE ?? '/',
});
