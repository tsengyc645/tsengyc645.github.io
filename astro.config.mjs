import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { unified } from '@astrojs/markdown-remark';
import remarkCjkFriendly from 'remark-cjk-friendly';
import { rehypeWpClasses } from './src/lib/rehype-wp-classes.mjs';

export default defineConfig({
  site: 'https://healthergo.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [react()],
  // 舊網址轉到新網址
  redirects: { '/2024/10/31/computer_workers/': '/2024/10/31/msk1_1/' },
  // 原站樣式含有給舊版 IE 的寫法，壓縮時略過
  vite: { css: { lightningcss: { errorRecovery: true } } },
  markdown: {
    processor: unified({
      smartypants: false,
      remarkPlugins: [remarkCjkFriendly],
      rehypePlugins: [rehypeWpClasses],
    }),
  },
});
