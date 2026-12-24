import { Link } from 'react-router-dom';
import { site } from '../config/site';
import { ArrowUpRight } from './Icons';

interface ClosingCTAProps {
  headline?: string;
  eyebrow?: string;
  buttonLabel?: string;
}

export function ClosingCTA({
  headline = "LET'S BUILD SOMETHING MEANINGFUL.",
  eyebrow = 'Start a conversation',
  buttonLabel = 'Start a project',
}: ClosingCTAProps) {
  return (
    <section className="closing-cta">
      <div className="container">
        <p className="eyebrow reveal">
          <span className="eyebrow__dot" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 className="closing-cta__title reveal">{headline}</h2>
        <div className="closing-cta__bottom reveal">
          <Link className="btn" to="/contact">
            {buttonLabel}
            <ArrowUpRight />
          </Link>
          <a className="text-link" href={`mailto:${site.email}`}>
            {site.email}
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
