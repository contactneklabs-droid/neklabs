import { LegalContent } from '../components/LegalContent';
import type { LegalDoc } from '../components/LegalContent';
import { PageBanner } from '../components/PageBanner';
import { routes } from '../config/routes';
import { pageSeo } from '../data/seo';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';

interface LegalPageProps {
  doc: LegalDoc;
}

export function Legal({ doc }: LegalPageProps) {
  const path = doc === 'privacy' ? routes.privacy : routes.terms;
  usePageMeta(pageSeo[path]);
  useReveal();

  return (
    <>
      <PageBanner
        index={doc === 'privacy' ? '06' : '07'}
        label="Legal"
        title={doc === 'privacy' ? 'PRIVACY POLICY' : 'TERMS & CONDITIONS'}
        lead={pageSeo[path].description}
      />
      <section className="section" aria-label={doc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}>
        <div className="container">
          <div className="editorial-block reveal" style={{ borderBottom: 0, paddingBottom: 0 }}>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              {doc === 'privacy' ? 'Privacy' : 'Terms'}
            </p>
            <div className="editorial-block__text">
              <LegalContent doc={doc} headingLevel="h2" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
