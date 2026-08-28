import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://khushdeep-anand.vercel.app',
  output: 'static',
  integrations: [react()],
});