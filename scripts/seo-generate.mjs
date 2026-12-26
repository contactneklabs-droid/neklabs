import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();

function getProjectSlugs() {
  const source = readFileSync(resolve(root, 'src/data/projects.ts'), 'utf8');
  const slugs = [];
  for (const match of source.matchAll(/^\s*slug:\s*'([^']+)'/gm)) {
    slugs.push(match[1]);
  }
  return [...new Set(slugs)];
}

export function generateSeoFiles(rawOrigin) {
  const origin = String(rawOrigin || '').trim().replace(/\/+$/, '');
  const isProductionHttps = /^https:\/\/[a-z0-9.-]+/i.test(origin);
  const isLocalPreview = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);
  if (!isProductionHttps && !isLocalPreview) {
    throw new Error('A verified HTTPS origin is required (e.g. https://www.example.com)');
  }

  const today = new Date().toISOString().slice(0, 10);
  const pages = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/about', priority: '0.8', changefreq: 'monthly' },
    { path: '/services', priority: '0.8', changefreq: 'monthly' },
    { path: '/standard', priority: '0.7', changefreq: 'monthly' },
    { path: '/contact', priority: '0.8', changefreq: 'monthly' },
    { path: '/privacy', priority: '0.3', changefreq: 'yearly' },
    { path: '/terms', priority: '0.3', changefreq: 'yearly' },
    ...getProjectSlugs().map((slug) => ({
      path: `/work/${slug}`,
      priority: '0.6',
      changefreq: 'monthly',
    })),
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.flatMap((page) => [
      '  <url>',
      `    <loc>${origin}${page.path}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>${page.changefreq}</changefreq>`,
      `    <priority>${page.priority}</priority>`,
      '  </url>',
    ]),
    '</urlset>',
    '',
  ].join('\n');

  const robots = [
    'User-agent: *',
    'Allow: /',
    '',
    '# Legacy hashed URLs redirect to canonical paths; do not crawl them.',
    'Disallow: /p/',
    'Disallow: /w/',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');

  return { xml, robots };
}

// CLI mode: SITE_URL=... npm run seo:generate
const isDirect = process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname);
if (isDirect) {
  const origin = process.env.SITE_URL || process.env.VITE_SITE_URL;
  if (!origin) {
    console.warn('[SEO] SITE_URL / VITE_SITE_URL not set — skipping static sitemap/robots generation.');
    process.exit(0);
  }
  try {
    const { xml, robots } = generateSeoFiles(origin);
    writeFileSync(resolve(root, 'public/sitemap.xml'), xml);
    writeFileSync(resolve(root, 'public/robots.txt'), robots);
    console.log(`[SEO] Generated sitemap.xml and robots.txt for ${origin}`);
  } catch (error) {
    console.error(`[SEO] ${error.message}`);
    process.exit(1);
  }
}
