import { site } from '../config/site';

export type LegalDoc = 'privacy' | 'terms';

interface LegalContentProps {
  doc: LegalDoc;
  headingLevel?: 'h2' | 'h3';
}

export function LegalContent({ doc, headingLevel = 'h3' }: LegalContentProps) {
  const H = headingLevel;

  return (
    <>
      {doc === 'privacy' ? (
        <>
          <H>Information you choose to share</H>
          <p>
            This website does not collect or store personal information on its
            own servers. When you complete the project enquiry form, the brief
            is composed in your browser and handed off to WhatsApp or your
            email client for you to send. Once sent, your message is handled by
            that messaging or email provider and by {site.brand} directly.
          </p>
          <H>Contact</H>
          <p>
            For any question about an enquiry or about how your information is
            handled, write to{' '}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
          <H>Cookies &amp; analytics</H>
          <p>
            This website does not set advertising cookies or use third-party
            analytics tracking.
          </p>
        </>
      ) : (
        <>
          <H>Use of this website</H>
          <p>
            The content on this website is provided for general information
            about {site.brand} and its capabilities. Project availability,
            scope and terms of engagement are discussed and agreed separately.
          </p>
          <H>Intellectual property</H>
          <p>
            The NEk LABS name, monogram, written content and site design belong
            to {site.brand}. Project names shown under Selected Work are used
            to identify studio initiatives and client work.
          </p>
          <H>Contact</H>
          <p>
            Questions regarding these terms can be directed to{' '}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </>
      )}
    </>
  );
}
