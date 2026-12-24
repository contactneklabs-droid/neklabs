import { useEffect, useRef } from 'react';
import { site } from '../config/site';
import { CloseIcon } from './Icons';

export type LegalDoc = 'privacy' | 'terms';

interface LegalModalProps {
  doc: LegalDoc | null;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!doc) return;
    previousFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      previousFocus.current?.focus();
    };
  }, [doc, onClose]);

  if (!doc) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
      >
        <div className="modal__head">
          <div>
            <p className="eyebrow">{site.brand} / Legal</p>
            <h2 id="legal-modal-title" className="modal__title">
              {doc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="modal__close"
            aria-label="Close dialog"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="modal__body">
          {doc === 'privacy' ? (
            <>
              <h3>Information you choose to share</h3>
              <p>
                This website does not collect or store personal information on its
                own servers. When you complete the project enquiry form, the brief
                is composed in your browser and handed off to WhatsApp or your
                email client for you to send. Once sent, your message is handled by
                that messaging or email provider and by {site.brand} directly.
              </p>
              <h3>Contact</h3>
              <p>
                For any question about an enquiry or about how your information is
                handled, write to{' '}
                <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
              <h3>Cookies &amp; analytics</h3>
              <p>
                This website does not set advertising cookies or use third-party
                analytics tracking.
              </p>
            </>
          ) : (
            <>
              <h3>Use of this website</h3>
              <p>
                The content on this website is provided for general information
                about {site.brand} and its capabilities. Project availability,
                scope and terms of engagement are discussed and agreed separately.
              </p>
              <h3>Intellectual property</h3>
              <p>
                The NEk LABS name, monogram, written content and site design belong
                to {site.brand}. Project names shown under Selected Work are used
                to identify studio initiatives and client work.
              </p>
              <h3>Contact</h3>
              <p>
                Questions regarding these terms can be directed to{' '}
                <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
