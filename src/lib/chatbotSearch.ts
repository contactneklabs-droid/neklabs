import knowledge from '../data/chatbotKnowledge.json';

export interface KnowledgeLink {
  label: string;
  route: string;
}

export interface KnowledgeEntry {
  id: string;
  category: string;
  title: string;
  keywords: string[];
  aliases?: string[];
  answer: string;
  links?: KnowledgeLink[];
  showContactCta?: boolean;
}

export interface SearchResult {
  entry: KnowledgeEntry;
  score: number;
}

export const chatbotKnowledge = knowledge as {
  welcome: string;
  fallback: string;
  suggestions: string[];
  entries: KnowledgeEntry[];
};

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'about', 'any', 'can', 'do', 'does', 'for', 'from',
  'how', 'i', 'in', 'is', 'it', 'me', 'my', 'of', 'on', 'or', 'our', 'please',
  'tell', 'the', 'to', 'us', 'what', 'when', 'where', 'which', 'who', 'why',
  'with', 'would', 'you', 'your',
]);

const SYNONYMS: Record<string, string[]> = {
  website: ['site', 'webpage', 'web'],
  web: ['website', 'site'],
  services: ['service', 'capabilities', 'offerings'],
  service: ['services'],
  products: ['product', 'projects', 'initiatives'],
  product: ['products'],
  automation: ['automate', 'automated'],
  automate: ['automation'],
  contact: ['reach', 'email', 'whatsapp', 'connect'],
  email: ['mail', 'contact'],
  whatsapp: ['wa', 'phone', 'number', 'contact'],
  agency: ['freelancer', 'company'],
  freelancer: ['agency'],
  support: ['maintenance', 'help', 'care'],
  maintenance: ['support', 'upkeep'],
  apps: ['app', 'application', 'applications'],
  app: ['apps', 'application'],
  application: ['app', 'software'],
  software: ['application', 'engineering'],
  pricing: ['budget', 'cost', 'quote'],
  quote: ['budget', 'pricing'],
  start: ['begin', 'hire', 'enquiry'],
  enquiry: ['inquiry', 'project', 'quote'],
};

const cache = new Map<string, SearchResult | null>();

export function normalizeQuery(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(input: string): string[] {
  return normalizeQuery(input)
    .split(' ')
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

function expandTokens(tokens: string[]): string[] {
  const expanded = new Set(tokens);
  for (const token of tokens) {
    for (const synonym of SYNONYMS[token] ?? []) expanded.add(synonym);
  }
  return Array.from(expanded);
}

function scoreEntry(query: string, tokens: string[], entry: KnowledgeEntry): number {
  const title = normalizeQuery(entry.title);
  const keywords = entry.keywords.map(normalizeQuery);
  const aliases = (entry.aliases ?? []).map(normalizeQuery);
  const answer = normalizeQuery(entry.answer);

  let score = 0;

  if (aliases.includes(query)) score += 16;
  if (title === query) score += 12;
  if (query.length > 3 && (aliases.some((a) => a.includes(query)) || title.includes(query))) {
    score += 8;
  }

  for (const keyword of keywords) {
    if (query === keyword) score += 9;
    else if (keyword.includes(query) && query.length > 3) score += 6;
    else if (query.includes(keyword) && keyword.length > 3) score += 4;
  }

  const expanded = expandTokens(tokens);
  for (const token of expanded) {
    if (aliases.some((a) => a.split(' ').includes(token))) score += 5;
    if (keywords.includes(token)) score += 5;
    else if (keywords.some((k) => k.split(' ').includes(token))) score += 3;
    if (title.split(' ').includes(token)) score += 2;
    if (answer.split(' ').includes(token)) score += 0.5;
  }

  return score;
}

/**
 * Local, offline weighted keyword retrieval over the centralized knowledge base.
 * Results are cached by normalized query to avoid duplicate work.
 */
export function searchKnowledge(rawQuery: string): SearchResult | null {
  const query = normalizeQuery(rawQuery);
  if (!query) return null;

  const cached = cache.get(query);
  if (cached !== undefined) return cached;

  const tokens = tokenize(query);
  const effectiveTokens = tokens.length ? tokens : query.split(' ');

  let best: SearchResult | null = null;
  for (const entry of chatbotKnowledge.entries) {
    const score = scoreEntry(query, effectiveTokens, entry);
    if (score > (best?.score ?? 0)) best = { entry, score };
  }

  const result = best && best.score >= 5 ? best : null;
  cache.set(query, result);
  return result;
}
