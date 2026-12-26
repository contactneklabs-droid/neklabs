import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { generateSeoFiles } from './scripts/seo-generate.mjs';

const configuredOrigin = (
  process.env.SITE_URL ||
  process.env.VITE_SITE_URL ||
  ''
).trim().replace(/\/+$/, '');

function seoFilesPlugin(): Plugin {
  const middleware = (server: { middlewares: { use: (fn: unknown) => void } }) => {
    server.middlewares.use((req: { url?: string; headers: Record<string, unknown> }, res: {
      setHeader: (k: string, v: string) => void;
      end: (body: string) => void;
    }, next: () => void) => {
      const url = req.url?.split('?')[0];
      if (url !== '/sitemap.xml' && url !== '/robots.txt') {
        next();
        return;
      }
      const host = String(req.headers.host || 'localhost');
      const origin = configuredOrigin || `http://${host}`;
      let files;
      try {
        files = generateSeoFiles(origin);
      } catch {
        next();
        return;
      }
      const isXml = url === '/sitemap.xml';
      res.setHeader('Content-Type', isXml ? 'application/xml; charset=utf-8' : 'text/plain; charset=utf-8');
      res.end(isXml ? files.xml : files.robots);
    });
  };

  return {
    name: 'nek-labs-seo-files',
    configureServer: middleware,
    configurePreviewServer: middleware,
    closeBundle() {
      if (!configuredOrigin) {
        console.warn('[SEO] SITE_URL / VITE_SITE_URL not set — static sitemap.xml and robots.txt not generated into dist/. Set it at deploy time.');
        return;
      }
      const { xml, robots } = generateSeoFiles(configuredOrigin);
      writeFileSync(resolve(process.cwd(), 'dist/sitemap.xml'), xml);
      writeFileSync(resolve(process.cwd(), 'dist/robots.txt'), robots);
      console.log(`[SEO] Wrote sitemap.xml and robots.txt for ${configuredOrigin}`);
    },
  };
}

export default defineConfig({
  plugins: [react(), seoFilesPlugin()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
  },
});
