import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://yourdomain.com',
  server: {
    allowedHosts: [
      'tumbling-unmatched-trustee.ngrok-free.dev'
    ]
  }
});