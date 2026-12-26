/**
 * Canonical public routes. All internal links, canonical tags and sitemap
 * entries use these stable, human-readable paths.
 */
export const routes = {
  home: '/',
  about: '/about',
  services: '/services',
  standard: '/standard',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
  work: (slug: string) => `/work/${slug}`,
} as const;

/**
 * Legacy hashed route tokens (kept only to redirect previously shared URLs
 * to their canonical equivalents without duplicate content).
 */
function toCryptoToken(input: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const c = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b) >>> 0;
  }
  return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`;
}

const legacyPageTokens: Record<string, string> = {
  [toCryptoToken('nek:route:about')]: routes.about,
  [toCryptoToken('nek:route:services')]: routes.services,
  [toCryptoToken('nek:route:standard')]: routes.standard,
  [toCryptoToken('nek:route:contact')]: routes.contact,
};

export function getLegacyPageDestination(token: string | undefined): string | null {
  return token ? (legacyPageTokens[token] ?? null) : null;
}

export function resolveProjectSlugByToken(
  token: string | undefined,
  slugs: string[]
): string | undefined {
  if (!token) return undefined;
  return slugs.find((slug) => toCryptoToken(`nek:work:${slug}`) === token);
}

export const canonicalPaths = [
  routes.home,
  routes.about,
  routes.services,
  routes.standard,
  routes.contact,
  routes.privacy,
  routes.terms,
] as const;
