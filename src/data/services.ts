export interface Service {
  index: string;
  slug: string;
  title: string;
  summary: string;
  value: string;
  useCases: string[];
}

export const services: Service[] = [
  {
    index: '01',
    slug: 'website-development',
    title: 'Website Development',
    summary:
      'Distinctive digital presences built with clarity, structure and intent — designed to represent a brand with precision.',
    value:
      'A considered, dependable point of presence that communicates credibility and makes every interaction feel deliberate.',
    useCases: [
      'Independent studio and brand websites',
      'Portfolio and editorial platforms',
      'Business and organisational presence',
    ],
  },
  {
    index: '02',
    slug: 'custom-web-applications',
    title: 'Custom Web Applications',
    summary:
      'Purpose-built browser-based tools shaped around the way a team or organisation actually works.',
    value:
      'Focused functionality without unnecessary complexity — turning everyday workflows into a coherent digital environment.',
    useCases: [
      'Internal dashboards and operating tools',
      'Client and member portals',
      'Interactive product interfaces',
    ],
  },
  {
    index: '03',
    slug: 'software-engineering',
    title: 'Software Engineering',
    summary:
      'Disciplined engineering for digital products that need to be reliable, maintainable and ready to grow.',
    value:
      'Software that holds up beyond launch, with structure and clarity built into its foundations.',
    useCases: [
      'New digital products and platforms',
      'Extension of existing systems',
      'Refinement of complex functionality',
    ],
  },
  {
    index: '04',
    slug: 'business-process-automation',
    title: 'Business Process Automation',
    summary:
      'Replacing repetitive manual steps with calmer, more consistent digital flows.',
    value:
      'Less friction, fewer hand-offs and more room to focus on work that requires human judgement.',
    useCases: [
      'Repetitive administrative workflows',
      'Coordination between disconnected tools',
      'Structured routing and follow-up processes',
    ],
  },
  {
    index: '05',
    slug: 'intelligent-digital-solutions',
    title: 'Intelligent Digital Solutions',
    summary:
      'Thoughtful application of intelligent capabilities where they genuinely improve an experience or decision.',
    value:
      'Practical intelligence applied to a real need — never technology added for its own sake.',
    useCases: [
      'Smarter information discovery',
      'Assisted content and knowledge workflows',
      'Adaptive digital experiences',
    ],
  },
  {
    index: '06',
    slug: 'digital-experiences-creative-technology',
    title: 'Digital Experiences & Creative Technology',
    summary:
      'Expressive, memorable interactions that balance craft, performance and purpose.',
    value:
      'A distinctive feel that sets a digital presence apart while remaining fast, usable and accessible.',
    useCases: [
      'Interactive brand experiences',
      'Experimental interfaces and prototypes',
      'Motion and visual systems for the web',
    ],
  },
  {
    index: '07',
    slug: 'website-maintenance-support',
    title: 'Website Maintenance & Support',
    summary:
      'Ongoing care that keeps a digital presence current, dependable and secure.',
    value:
      'Continuity and peace of mind, with a direct line for updates, improvements and practical support.',
    useCases: [
      'Routine updates and content changes',
      'Performance and reliability checks',
      'Post-launch improvements and support',
    ],
  },
];
