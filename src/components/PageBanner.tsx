import type { ReactNode } from 'react';
import { site } from '../config/site';

interface PageBannerProps {
  index: string;
  label: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}

export function PageBanner({ index, label, title, lead, children }: PageBannerProps) {
  return (
    <section className="page-banner">
      <img
        className="page-banner__watermark"
        src={site.logoLocal}
        alt=""
        aria-hidden="true"
      />
      <div className="container page-banner__inner">
        <p className="eyebrow">
          <span className="eyebrow__dot" aria-hidden="true" />
          {index} / {label}
        </p>
        <h1 className="page-banner__title">{title}</h1>
        {lead && <p className="page-banner__lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
