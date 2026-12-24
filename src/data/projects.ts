export interface Project {
  slug: string;
  index: string;
  name: string;
  category: string;
  year: string;
  status: string;
  summary: string;
  focus: string[];
}

/**
 * Genuine NEk LABS initiatives and client work, with status labels preserved
 * as published on the original studio site. No invented metrics or results.
 */
export const projects: Project[] = [
  {
    slug: 'nek-forge',
    index: '01',
    name: 'NEk | Forge',
    category: 'Design System / UI Library',
    year: '2026',
    status: 'Active',
    summary:
      'A studio design system and interface library — an ongoing initiative focused on consistent, reusable digital building blocks.',
    focus: ['Design system', 'Interface library', 'Studio initiative'],
  },
  {
    slug: 'nek-studiodeck',
    index: '02',
    name: 'NEk | StudioDek',
    category: 'Desktop System / PC Control',
    year: '2026',
    status: 'Advanced Prototype',
    summary:
      'A desktop control system exploring a more direct, considered relationship between a person and their workstation.',
    focus: ['Desktop system', 'Control interface', 'Prototype'],
  },
  {
    slug: 'nek-controldeck',
    index: '03',
    name: 'NEk | ControlDeck',
    category: 'Mobile Control / Networking',
    year: '2026',
    status: 'Under Development',
    summary:
      'A mobile control experience centred on networking and coordinated device interaction.',
    focus: ['Mobile control', 'Networking', 'Product development'],
  },
  {
    slug: 'nek-performance-os',
    index: '04',
    name: 'NEk | Performance OS',
    category: 'Fitness & Performance System',
    year: '2025',
    status: 'Under Development',
    summary:
      'A structured digital system for fitness and performance management, in active development.',
    focus: ['Performance system', 'Structured workflows', 'Product development'],
  },
  {
    slug: 'nek-smart-device-control',
    index: '05',
    name: 'NEk | Smart Device Control',
    category: 'PWA / QR Authentication',
    year: '2025',
    status: 'Active Prototype',
    summary:
      'A browser-based device control prototype exploring streamlined access through QR-based authentication.',
    focus: ['Device control', 'Access experience', 'Active prototype'],
  },
  {
    slug: 'gokush-photography',
    index: '06',
    name: 'Gokush Photography',
    category: 'Client Work / Web Development',
    year: '2025',
    status: 'Completed & Deployed',
    summary:
      'A completed client website for Gokush Photography, developed and deployed as a dedicated visual presence.',
    focus: ['Client work', 'Web development', 'Deployed website'],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
