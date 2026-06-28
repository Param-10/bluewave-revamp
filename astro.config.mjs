import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

const isVercel = process.env.VERCEL === '1';
const isProd = process.env.NODE_ENV === 'production';

export default defineConfig({
  site: isVercel ? 'https://bluewave-revamp.vercel.app' : 'https://param-10.github.io',
  base: isProd && !isVercel ? '/bluewave-revamp' : '/',
  output: 'static',
  trailingSlash: 'always',
  integrations: [tailwind()],
});
