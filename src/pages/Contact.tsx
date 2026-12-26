import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight, EmailIcon, WhatsAppIcon } from '../components/Icons';
import { PageBanner } from '../components/PageBanner';
import { routes } from '../config/routes';
import { getEmailUrl, getWhatsAppUrl, site } from '../config/site';
import { pageSeo } from '../data/seo';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import {
  budgetOptions,
  buildProjectBrief,
  initialEnquiryValues,
  projectCategories,
  timelineOptions,
  validateEnquiry,
} from '../lib/enquiry';
import type { EnquiryErrors, EnquiryField, EnquiryFormValues } from '../lib/enquiry';

export function Contact() {
  usePageMeta(pageSeo[routes.contact]);
  useReveal();

  const [values, setValues] = useState<EnquiryFormValues>(initialEnquiryValues);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<{ title: string; text: string } | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const brief = useMemo(() => buildProjectBrief(values), [values]);
  const whatsappDirectUrl = getWhatsAppUrl();

  function update(field: EnquiryField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateEnquiry(values);
    setErrors(nextErrors);
    setStatus(null);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = Object.keys(nextErrors)[0];
      const field = document.getElementById(`field-${firstInvalid}`);
      field?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      field?.focus({ preventScroll: true });
      return;
    }

    setPreviewOpen(true);
    const url = getWhatsAppUrl(brief);

    if (url) {
      if (window.matchMedia?.('(pointer: coarse)').matches) {
        window.location.href = url;
      } else {
        const opened = window.open(url, '_blank', 'noopener,noreferrer');
        if (!opened) window.location.assign(url);
      }
      setStatus({
        title: 'Your enquiry is ready in WhatsApp.',
        text: 'Review the prefilled message and press Send in WhatsApp to submit it.',
      });
    } else {
      setStatus({
        title: 'WhatsApp recipient is not configured.',
        text: 'Use the email or copy-brief options below to send your enquiry.',
      });
    }
  }

  function handleEmailAlternative() {
    setPreviewOpen(true);
    window.location.href = getEmailUrl('New Project Enquiry — NEk.LABS', brief);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatus({
        title: 'Copy unavailable',
        text: 'Select the brief preview below and copy it manually.',
      });
      setPreviewOpen(true);
    }
  }

  function renderField(
    field: EnquiryField,
    label: string,
    placeholder: string,
    options?: { type: string; autoComplete?: string; inputMode?: 'email' | 'tel' | 'text' }
  ) {
    const isTextarea = field === 'description';
    const errorId = `error-${field}`;
    const describedBy = errors[field] ? errorId : undefined;

    return (
      <div
        className={`field ${isTextarea || field === 'category' ? 'field--full' : ''}`}
        key={field}
      >
        <label className="field__label" htmlFor={`field-${field}`}>
          {label} <span aria-hidden="true">*</span>
        </label>

        {isTextarea ? (
          <textarea
            id={`field-${field}`}
            name={field}
            className="field__control"
            placeholder={placeholder}
            value={values[field]}
            onChange={(e) => update(field, e.target.value)}
            aria-invalid={Boolean(errors[field])}
            aria-describedby={describedBy}
            rows={4}
          />
        ) : (
          <input
            id={`field-${field}`}
            name={field}
            type={options?.type ?? 'text'}
            autoComplete={options?.autoComplete}
            inputMode={options?.inputMode}
            className="field__control"
            placeholder={placeholder}
            value={values[field]}
            onChange={(e) => update(field, e.target.value)}
            aria-invalid={Boolean(errors[field])}
            aria-describedby={describedBy}
          />
        )}

        {errors[field] && (
          <span className="field__error" id={errorId} role="alert">
            {errors[field]}
          </span>
        )}
      </div>
    );
  }

  function renderSelect(field: EnquiryField, label: string, items: string[]) {
    const errorId = `error-${field}`;
    return (
      <div className={`field ${field === 'category' ? 'field--full' : ''}`} key={field}>
        <label className="field__label" htmlFor={`field-${field}`}>
          {label} <span aria-hidden="true">*</span>
        </label>
        <select
          id={`field-${field}`}
          name={field}
          className="field__control"
          value={values[field]}
          onChange={(e) => update(field, e.target.value)}
          aria-invalid={Boolean(errors[field])}
          aria-describedby={errors[field] ? errorId : undefined}
        >
          <option value="">Select an option</option>
          {items.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        {errors[field] && (
          <span className="field__error" id={errorId} role="alert">
            {errors[field]}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="contact-page">
      <PageBanner
        index="05"
        label="Contact"
        title="BUILD WHAT'S NEXT."
        lead="Tell us what you're aiming for. We'll turn your idea into a clear, actionable project brief."
      />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <aside className="contact-aside reveal" aria-label="Direct contact channels">
              <div className="contact-panel">
                <p className="eyebrow">
                  <span className="eyebrow__dot" aria-hidden="true" />
                  Direct Channels
                </p>
                <div className="contact-channels">
                  <a
                    className="contact-channel"
                    href={whatsappDirectUrl ?? 'tel:+917411671684'}
                    target={whatsappDirectUrl ? '_blank' : undefined}
                    rel={whatsappDirectUrl ? 'noopener noreferrer' : undefined}
                  >
                    <WhatsAppIcon size={18} />
                    <div>
                      <span className="mono contact-channel__label">WhatsApp / Phone</span>
                      <span className="contact-channel__value">7411671684</span>
                    </div>
                    <ArrowUpRight size={16} />
                  </a>

                  <a className="contact-channel" href={`mailto:${site.email}`}>
                    <EmailIcon size={18} />
                    <div>
                      <span className="mono contact-channel__label">Email</span>
                      <span className="contact-channel__value">{site.email}</span>
                    </div>
                    <ArrowUpRight size={16} />
                  </a>
                </div>

                <div className="contact-hours">
                  <span className="mono">Studio Hours</span>
                  <p>Mon – Sat · 10:00 – 19:00 IST</p>
                </div>
              </div>
            </aside>

            <div className="contact-form-wrap reveal">
              <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  {renderField('fullName', 'Full name', 'Your name', {
                    type: 'text',
                    autoComplete: 'name',
                  })}
                  {renderField('email', 'Email address', 'you@company.com', {
                    type: 'email',
                    autoComplete: 'email',
                    inputMode: 'email',
                  })}
                  {renderField('whatsapp', 'WhatsApp number', '+91 7411671684', {
                    type: 'tel',
                    autoComplete: 'tel',
                    inputMode: 'tel',
                  })}
                  {renderSelect('category', 'Project category', projectCategories)}
                  {renderSelect('budget', 'Estimated budget', budgetOptions)}
                  {renderSelect('timeline', 'Expected timeline', timelineOptions)}
                  {renderField(
                    'description',
                    'Project overview',
                    'Briefly describe your goals, scope, and what you want to build.'
                  )}
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn">
                    Send via WhatsApp
                    <ArrowUpRight />
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={handleEmailAlternative}
                  >
                    Send via Email
                    <ArrowUpRight />
                  </button>
                  <button type="button" className="btn btn--ghost" onClick={handleCopy}>
                    {copied ? 'Copied brief' : 'Copy brief'}
                  </button>
                </div>

                {status && (
                  <div className="form-status" role="status" aria-live="polite">
                    <strong>{status.title}</strong>
                    <p>{status.text}</p>
                  </div>
                )}

                {previewOpen && (
                  <div className="brief-preview">
                    <p className="mono">Formatted Brief Preview</p>
                    <pre>{brief}</pre>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
