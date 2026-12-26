export interface Differentiator {
  index: string;
  title: string;
  statement: string;
  description: string;
}

export const differentiators: Differentiator[] = [
  {
    index: '01',
    title: 'PROBLEM FIRST',
    statement: 'We understand before we build.',
    description:
      'Every project begins with understanding the actual challenge, identifying opportunities and defining what needs to be solved.',
  },
  {
    index: '02',
    title: 'PRODUCT THINKING',
    statement: 'Beyond individual deliverables.',
    description:
      "We don't limit our thinking to client requirements. We also explore, develop and evolve independent digital products and ideas.",
  },
  {
    index: '03',
    title: 'ENGINEERING WITH PURPOSE',
    statement: 'Every decision has a reason.',
    description:
      'Solutions are designed around practical requirements, usability, reliability and long-term value rather than unnecessary complexity.',
  },
  {
    index: '04',
    title: 'DESIGN MEETS FUNCTION',
    statement: 'It should work beautifully.',
    description:
      'We believe a digital experience should combine thoughtful design, intuitive interaction and dependable functionality.',
  },
  {
    index: '05',
    title: 'BUILT TO EVOLVE',
    statement: 'The launch is not the finish line.',
    description:
      'We value continuous improvement, adaptability, maintenance and solutions that can grow with changing requirements.',
  },
];
