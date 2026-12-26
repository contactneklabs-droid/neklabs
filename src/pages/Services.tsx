import { Link } from 'react-router-dom';
import { ArrowUpRight } from '../components/Icons';
import { JsonLd } from '../components/JsonLd';
import { PageBanner } from '../components/PageBanner';
import { canonicalUrl, site } from '../config/site';
import { routes } from '../config/routes';
import { pageSeo } from '../data/seo';
import { approachStages, services } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Digital Services & Software Engineering',
  description: pageSeo[routes.services].description,
  provider: { '@type': 'Organization', name: site.brand, url: canonicalUrl(routes.home) },
  url: canonicalUrl(routes.services),
  areaServed: [
    { '@type': 'Country', name: 'India' },
    { '@type': 'City', name: site.locality },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'NEk LABS Services',
    itemListElement: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        description: service.summary,
      },
    })),
  },
};

export function Services() {
  usePageMeta(pageSeo[routes.services]);
  useReveal();

  return (
    <>
      <JsonLd data={serviceSchema} />
      <PageBanner
        index="03"
        label="Services"
        title="WHAT WE BRING TO LIFE."
        lead="We engineer digital experiences, intelligent systems and meaningful solutions designed around real-world needs."
      />

      <section className="section" aria-label="Seven service areas">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow reveal">
              <span className="eyebrow__dot" aria-hidden="true" />
              Capabilities
            </p>
            <div>
              <h2 className="section-head__title reveal">Seven areas of focus.</h2>
              <p className="section-head__note reveal">
                From a considered digital presence to evolving products and ongoing
                support — each area is shaped around the problem it exists to solve.
              </p>
            </div>
          </div>

          <div className="service-list">
            {services.map((service) => (
              <article className="service-item reveal" key={service.slug}>
                <div className="service-item__rail">
                  <span className="service-item__index">{service.index}</span>
                  <ArrowUpRight className="service-item__arrow" />
                </div>
                <div>
                  <h3 className="service-item__title">{service.title}</h3>
                  <p className="service-item__summary">{service.summary}</p>
                </div>
                <div className="service-item__detail">
                  <span className="service-item__label">Deliverables</span>
                  <ul className="service-item__uses">
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="approach-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow reveal">
              <span className="eyebrow__dot" aria-hidden="true" />
              Method
            </p>
            <div>
              <h2 id="approach-heading" className="section-head__title reveal">
                HOW WE APPROACH EVERY CHALLENGE.
              </h2>
            </div>
          </div>

          <div className="approach-grid">
            {approachStages.map((stage) => (
              <div className="approach-step reveal" key={stage.index}>
                <span className="approach-step__index">{stage.index}</span>
                <h3 className="approach-step__title">{stage.title}</h3>
                <p className="approach-step__desc">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section services-contact" aria-labelledby="services-contact-heading">
        <div className="container">
          <div className="services-contact__inner reveal">
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Next step
            </p>
            <h2 id="services-contact-heading" className="services-contact__title">
              HAVE SOMETHING IN MIND?
            </h2>
            <p className="services-contact__text">
              Every meaningful solution starts with a conversation.
            </p>
            <Link className="btn" to={routes.contact}>
              Start a project
              <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
