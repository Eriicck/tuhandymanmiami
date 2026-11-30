import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Lee el archivo .env si existe (en Netlify las variables se cargan desde el panel).
try { process.loadEnvFile(); } catch {}

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://tuhandymanmiami.netlify.app',
  integrations: [react(), sitemap({ filter: (url) => !url.includes('/404') })],
  build: { inlineStylesheets: 'always' },
  // Puerto propio para no chocar con otros proyectos abiertos (4321 lo usa otra web).
  server: { port: 4330 },
});
