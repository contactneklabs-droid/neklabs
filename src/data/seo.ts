import { routes } from '../config/routes';
import type { Project } from './projects';

export interface PageSeo {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
}

export const pageSeo: Record<string, PageSeo> = {
  [routes.home]: {
    title: 'NEK LABS | Independent Digital Technology Studio',
    description:
      'NEK LABS is an independent digital technology studio engineering digital experiences, intelligent systems, custom software and meaningful solutions.',
    path: routes.home,
  },
  [routes.about]: {
    title: 'About NEK LABS | Independent Digital Technology Studio',
    description:
      'Learn about NEK LABS, an independent digital technology studio driven by curiosity, engineering, independent product development and meaningful digital innovation.',
    path: routes.about,
  },
  [routes.services]: {
    title: 'Digital Services & Software Engineering | NEK LABS',
    description:
      'Explore NEK LABS services: website development, custom systems, business process automation, creative technology, software engineering, digital product development and ongoing support.',
    path: routes.services,
  },
  [routes.standard]: {
    title: 'The NEK Standard | Our Engineering Principles',
    description:
      'The NEK Standard — six principles guiding purposeful engineering, simplicity, reliability, design and continuous improvement at NEK LABS.',
    path: routes.standard,
  },
  [routes.contact]: {
    title: 'Contact NEK LABS | Start a Digital Project',
    description:
      'Contact NEK LABS to discuss a website, custom software, automation or digital product enquiry via a prefilled WhatsApp brief or email.',
    path: routes.contact,
  },
  [routes.privacy]: {
    title: 'Privacy Policy | NEK LABS',
    description:
      'How NEK LABS handles project enquiry details, cookies and analytics on the official NEK LABS website.',
    path: routes.privacy,
  },
  [routes.terms]: {
    title: 'Terms & Conditions | NEK LABS',
    description:
      'Terms governing use of the NEK LABS website, project engagements and intellectual property.',
    path: routes.terms,
  },
};

export function getProjectSeo(project: Project): PageSeo {
  return {
    title: `${project.name} | Selected Work | NEK LABS`,
    description: project.summary,
    path: routes.work(project.slug),
    ogType: 'article',
  };
}
