import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { routes } from '../config/routes';
import { site } from '../config/site';
import { CloseIcon } from './Icons';
import { LegalContent } from './LegalContent';
import type { LegalDoc } from './LegalContent';

export type { LegalDoc };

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
          <LegalContent doc={doc} />
          <p>
            <Link
              to={doc === 'privacy' ? routes.privacy : routes.terms}
              onClick={onClose}
              className="text-link"
              style={{ marginTop: 14 }}
            >
              View full {doc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
