import { PageBanner } from '../components/PageBanner';
import { services } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';

export function Services() {
  usePageMeta({
    title: 'Services — NEk LABS',
    description:
      'What we bring to life: website development, custom web applications, software engineering, automation, intelligent digital solutions, creative technology and ongoing support.',
    path: '/services',
  });
  useReveal();

  return (
    <>
      <PageBanner
        index="03"
        label="Services"
        title="WHAT WE BRING TO LIFE."
        lead="Seven focused capabilities — from a considered digital presence to custom software, intelligent systems and lasting support."
      />

      <section className="section" aria-label="Services offered">
        <div className="container">
          <div className="service-list">
            {services.map((service) => (
              <article className="service-item reveal" key={service.slug}>
                <span className="service-item__index">{service.index}</span>
                <div>
                  <h2 className="service-item__title">{service.title}</h2>
                  <p className="service-item__summary">{service.summary}</p>
                </div>
                <div className="service-item__detail">
                  <div>
                    <span className="service-item__label">Value delivered</span>
                    <p className="service-item__value">{service.value}</p>
                  </div>
                  <div>
                    <span className="service-item__label">Relevant use cases</span>
                    <ul className="service-item__uses">
                      {service.useCases.map((useCase) => (
                        <li key={useCase}>{useCase}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
