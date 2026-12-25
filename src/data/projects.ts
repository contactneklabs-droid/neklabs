export interface Project {
  slug: string;
  index: string;
  name: string;
  category: string;
  year: string;
  status: string;
  image: string;
  summary: string;
  overview: string;
  problem: string;
  approach: string;
  deliverables: string[];
  stack: string[];
  focus: string[];
}

/**
 * Genuine NEk LABS initiatives and client work, with status labels preserved
 * as published on the original studio site.
 */
export const projects: Project[] = [
  {
    slug: 'nek-forge',
    index: '01',
    name: 'NEk | Forge',
    category: 'Design System / UI Library',
    year: '2026',
    status: 'Active',
    image:
      'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1400&q=80',
    summary:
      'A studio design system and interface library — an ongoing initiative focused on consistent, reusable digital building blocks.',
    overview:
      'NEk | Forge is our internal foundation for building fast, cohesive interfaces across studio products and client engagements. Instead of reinventing layout primitives, typography scales, and interactive controls for every project, Forge standardizes them into a single composable system.',
    problem:
      'Rapidly shipping multiple web applications and prototypes often leads to fragmented UI patterns, inconsistent spacing, and duplicated accessibility work.',
    approach:
      'We structured Forge around strict monochrome contrast tokens, fluid CSS typography, and accessible, zero-bloat React primitives that adapt cleanly from marketing sites to dense control dashboards.',
    deliverables: [
      'Design token architecture & fluid type scale',
      'Accessible React UI primitives & layout grids',
      'Motion & interaction guidelines',
    ],
    stack: ['React', 'TypeScript', 'CSS Custom Properties', 'Vite'],
    focus: ['Design system', 'Interface library', 'Studio initiative'],
  },
  {
    slug: 'nek-studiodeck',
    index: '02',
    name: 'NEk | StudioDek',
    category: 'Desktop System / PC Control',
    year: '2026',
    status: 'Advanced Prototype',
    image:
      'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1400&q=80',
    summary:
      'A desktop control system exploring a more direct, considered relationship between a person and their workstation.',
    overview:
      'NEk | StudioDek rethinks how creators, engineers, and power users interact with their local workstation. It consolidates system controls, workspace switching, and quick-launch macros into a distraction-free desktop companion.',
    problem:
      'Everyday workstation workflows are scattered across OS menus, terminal windows, and background utilities, creating constant context-switching friction.',
    approach:
      'Designed with a low-latency local architecture and a tactile, keyboard-first interface, StudioDek surfaces only the controls needed in the moment while keeping system overhead minimal.',
    deliverables: [
      'Desktop control interface & command palette',
      'Workspace & macro orchestration layer',
      'Low-latency local system bridge',
    ],
    stack: ['TypeScript', 'Desktop Runtime', 'System APIs', 'IPC'],
    focus: ['Desktop system', 'Control interface', 'Prototype'],
  },
  {
    slug: 'nek-controldeck',
    index: '03',
    name: 'NEk | ControlDeck',
    category: 'Mobile Control / Networking',
    year: '2026',
    status: 'Under Development',
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80',
    summary:
      'A mobile control experience centred on networking and coordinated device interaction.',
    overview:
      'NEk | ControlDeck extends workstation and local-network control to mobile devices. It enables seamless pairing, state synchronization, and remote command execution across devices on the same network.',
    problem:
      'Controlling connected devices or local tools from a phone often requires clunky web portals, manual IP entry, or unreliable third-party cloud relays.',
    approach:
      'We are engineering a local-first networking layer with instant session handoff and a responsive mobile-first control surface built for one-handed operation.',
    deliverables: [
      'Local-network discovery & pairing flow',
      'Mobile-first control surface',
      'Real-time state synchronization protocol',
    ],
    stack: ['React', 'WebSockets', 'Local Networking', 'PWA'],
    focus: ['Mobile control', 'Networking', 'Product development'],
  },
  {
    slug: 'nek-performance-os',
    index: '04',
    name: 'NEk | Performance OS',
    category: 'Fitness & Performance System',
    year: '2025',
    status: 'Under Development',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=80',
    summary:
      'A structured digital system for fitness and performance management, in active development.',
    overview:
      'NEk | Performance OS is a structured tracking and planning environment designed for athletes and coaches who want clarity over their training blocks, recovery, and progression without noisy social feeds.',
    problem:
      'Most fitness apps prioritize gamification and social clutter over structured programming, long-term trend visibility, and fast daily logging.',
    approach:
      'We modeled the system around clean training cycles, friction-free session logging, and clear readiness indicators that respect the user’s focus.',
    deliverables: [
      'Training block & session data model',
      'Fast daily logging interface',
      'Progress & readiness analytics views',
    ],
    stack: ['React', 'TypeScript', 'Structured State', 'PWA'],
    focus: ['Performance system', 'Structured workflows', 'Product development'],
  },
  {
    slug: 'nek-smart-device-control',
    index: '05',
    name: 'NEk | Smart Device Control',
    category: 'PWA / QR Authentication',
    year: '2025',
    status: 'Active Prototype',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80',
    summary:
      'A browser-based device control prototype exploring streamlined access through QR-based authentication.',
    overview:
      'NEk | Smart Device Control demonstrates how physical hardware or shared environments can be controlled securely from any mobile browser without requiring a dedicated app install.',
    problem:
      'Native companion apps create high onboarding friction for temporary or shared device access, requiring downloads, account creation, and manual pairing.',
    approach:
      'By combining a lightweight Progressive Web App with scoped, time-bound QR token authentication, users can scan and immediately access a tailored control interface.',
    deliverables: [
      'QR-based scoped session authentication',
      'Zero-install PWA control interface',
      'Real-time device command dispatch',
    ],
    stack: ['PWA', 'TypeScript', 'QR Auth', 'Web APIs'],
    focus: ['Device control', 'Access experience', 'Active prototype'],
  },
  {
    slug: 'gokush-photography',
    index: '06',
    name: 'Gokush Photography',
    category: 'Client Work / Web Development',
    year: '2025',
    status: 'Completed & Deployed',
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=80',
    summary:
      'A completed client website for Gokush Photography, developed and deployed as a dedicated visual presence.',
    overview:
      'Gokush Photography needed a fast, distraction-free digital portfolio that lets high-resolution photography take center stage while making client booking and enquiries effortless.',
    problem:
      'Template portfolio sites often suffer from slow image loading, cluttered navigation, and generic layouts that detract from the photographer’s visual identity.',
    approach:
      'We engineered a custom, performance-tuned web presence with responsive image delivery, clean editorial pacing, and a direct enquiry workflow.',
    deliverables: [
      'Custom responsive portfolio website',
      'Optimized media loading & gallery layout',
      'Direct client enquiry integration',
    ],
    stack: ['React', 'Vite', 'Responsive CSS', 'SEO'],
    focus: ['Client work', 'Web development', 'Deployed website'],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
