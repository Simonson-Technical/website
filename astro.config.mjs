import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://simonsontechnical.com',
  server: {
    allowedHosts: [
      'tumbling-unmatched-trustee.ngrok-free.dev'
    ]
  }
});