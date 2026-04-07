import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

const isProd = process.env.NODE_ENV === 'production';

export default defineConfig({
  site: 'https://param-10.github.io',
  base: isProd ? '/bluewave-revamp' : '/',
  output: 'static',
  trailingSlash: 'always',
  integrations: [tailwind()],
});
