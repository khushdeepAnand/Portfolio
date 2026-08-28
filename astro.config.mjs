import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://portfolio-liart-one-9bh83dlhla.vercel.app/',
  output: 'static',
  integrations: [react()],
});