import { PageBanner } from '../components/PageBanner';
import { principles } from '../data/principles';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';

export function Standard() {
  usePageMeta({
    title: 'The NEK Standard — NEk LABS',
    description:
      'Our work. Our standard. Six principles that guide NEk LABS: purpose before technology, intention, simplicity, less friction, longevity and continuous evolution.',
    path: '/standard',
  });
  useReveal();

  return (
    <>
      <PageBanner
        index="04"
        label="The NEK Standard"
        title="OUR WORK. OUR STANDARD."
        lead="A set of principles that keep every decision grounded in purpose, clarity and long-term value."
      />

      <section className="section" aria-label="The six principles">
        <div className="container">
          <div className="principle-list">
            {principles.map((principle) => (
              <div className="principle-row reveal" key={principle.number}>
                <span className="principle-row__number">{principle.number}</span>
                <h2 className="principle-row__title">{principle.title}</h2>
                <p className="principle-row__desc">{principle.description}</p>
              </div>
            ))}
          </div>

          <div className="editorial-block reveal" style={{ borderBottom: 0, paddingBottom: 0 }}>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              The measure
            </p>
            <div>
              <h3 className="editorial-block__title">
                A standard is only meaningful when it is visible in the work.
              </h3>
              <div className="editorial-block__text" style={{ marginTop: 20 }}>
                <p>
                  These principles are not statements for display. They are the
                  reference point for every solution we shape — from the first
                  question to the details someone experiences years later.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
