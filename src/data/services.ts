export interface Service {
  index: string;
  slug: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export const services: Service[] = [
  {
    index: '01',
    slug: 'digital-presence',
    title: 'DIGITAL PRESENCE',
    summary:
      'Websites and digital identities shaped with precision, clarity and a distinct point of view.',
    deliverables: [
      'Business websites',
      'Professional portfolios',
      'Brand-focused digital experiences',
      'Landing pages',
      'Responsive website experiences',
    ],
  },
  {
    index: '02',
    slug: 'custom-systems',
    title: 'CUSTOM SYSTEMS',
    summary:
      'Purpose-built applications and software designed around the way people actually work.',
    deliverables: [
      'Custom business applications',
      'Management systems',
      'Internal operational platforms',
      'Data-driven applications',
      'Custom digital workflows',
    ],
  },
  {
    index: '03',
    slug: 'intelligent-automation',
    title: 'INTELLIGENT AUTOMATION',
    summary:
      'Smarter workflows that remove repetition and turn daily friction into possibility.',
    deliverables: [
      'Business process automation',
      'Workflow optimisation',
      'Data processing automation',
      'Automated reporting',
      'Connected digital workflows',
    ],
  },
  {
    index: '04',
    slug: 'creative-technology',
    title: 'CREATIVE TECHNOLOGY',
    summary:
      'Expressive digital experiences where engineering discipline meets considered craft.',
    deliverables: [
      'Interactive digital experiences',
      'Creative web experiences',
      'Digital interfaces',
      'Multimedia-oriented solutions',
      'Experimental digital concepts',
    ],
  },
  {
    index: '05',
    slug: 'software-engineering',
    title: 'SOFTWARE ENGINEERING',
    summary:
      'Purposeful software solutions developed around specific requirements and practical challenges.',
    deliverables: [
      'Custom software development',
      'Application engineering',
      'System functionality',
      'Integration solutions',
      'Technical improvements',
    ],
  },
  {
    index: '06',
    slug: 'digital-product-development',
    title: 'DIGITAL PRODUCT DEVELOPMENT',
    summary:
      'From early concepts to functional digital products, we explore, develop and evolve ideas into usable solutions.',
    deliverables: [
      'Product concept development',
      'Digital product engineering',
      'MVP development',
      'Product functionality',
      'Iterative improvements',
    ],
  },
  {
    index: '07',
    slug: 'maintenance-support',
    title: 'MAINTENANCE & SUPPORT',
    summary:
      'Reliable ongoing support to keep digital solutions functional, secure and evolving.',
    deliverables: [
      'Website maintenance',
      'Technical support',
      'Performance improvements',
      'Issue resolution',
      'Ongoing enhancements',
    ],
  },
];

export const approachStages = [
  {
    index: '01',
    title: 'UNDERSTAND',
    description: 'Understand the objective, problem and requirements.',
  },
  {
    index: '02',
    title: 'DEFINE',
    description: 'Establish the direction and identify the right solution.',
  },
  {
    index: '03',
    title: 'ENGINEER',
    description: 'Develop the solution with purpose and attention to detail.',
  },
  {
    index: '04',
    title: 'EVOLVE',
    description: 'Improve, maintain and adapt as requirements change.',
  },
];
