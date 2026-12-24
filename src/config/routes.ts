/**
 * Deterministic cryptographic route tokens for internal pages and case studies.
 * Keeps public URLs non-enumerable while remaining stable across builds.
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

export const routes = {
  home: '/',
  about: `/p/${toCryptoToken('nek:route:about')}`,
  services: `/p/${toCryptoToken('nek:route:services')}`,
  standard: `/p/${toCryptoToken('nek:route:standard')}`,
  contact: `/p/${toCryptoToken('nek:route:contact')}`,
  work: (slug: string) => `/w/${toCryptoToken(`nek:work:${slug}`)}`,
} as const;

export function resolveProjectSlugByToken(token: string | undefined, slugs: string[]): string | undefined {
  if (!token) return undefined;
  return slugs.find((slug) => toCryptoToken(`nek:work:${slug}`) === token);
}
