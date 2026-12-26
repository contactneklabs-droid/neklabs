import { canonicalUrl, site } from '../config/site';
import { routes } from '../config/routes';
import { JsonLd } from './JsonLd';

export function OrganizationSchema() {
  const orgId = canonicalUrl('/#organization');
  const websiteId = canonicalUrl('/#website');

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: site.brand,
        url: canonicalUrl(routes.home),
        logo: {
          '@type': 'ImageObject',
          url: site.logoAsset,
        },
        description: site.siteDescription,
        email: `mailto:${site.email}`,
        telephone: site.whatsappNumber ? `+${site.whatsappNumber}` : undefined,
        sameAs: [site.instagram, site.linkedin],
        address: {
          '@type': 'PostalAddress',
          addressLocality: site.locality,
          addressRegion: site.region,
          addressCountry: site.country,
        },
        areaServed: [
          { '@type': 'City', name: site.locality },
          { '@type': 'Country', name: 'India' },
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'Project enquiries',
          email: site.email,
          ...(site.whatsappNumber ? { telephone: `+${site.whatsappNumber}` } : {}),
          availableLanguage: ['English'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: site.brand,
        url: canonicalUrl(routes.home),
        description: site.siteDescription,
        publisher: { '@id': orgId },
        inLanguage: 'en-IN',
      },
    ],
  };

  return <JsonLd data={data} />;
}
