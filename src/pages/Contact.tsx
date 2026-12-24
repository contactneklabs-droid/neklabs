import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight } from '../components/Icons';
import { PageBanner } from '../components/PageBanner';
import { getEmailUrl, getWhatsAppUrl, site } from '../config/site';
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
  usePageMeta({
    title: 'Contact — NEk LABS',
    description:
      "Let's build something meaningful. Start a project enquiry with NEk LABS via a prefilled WhatsApp brief or email.",
    path: '/contact',
  });
  useReveal();

  const [values, setValues] = useState<EnquiryFormValues>(initialEnquiryValues);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<{ title: string; text: string } | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const brief = useMemo(() => buildProjectBrief(values), [values]);
  const whatsappConfigured = Boolean(site.whatsappNumber);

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
      document.getElementById(`field-${firstInvalid}`)?.focus();
      return;
    }

    setPreviewOpen(true);
    const url = getWhatsAppUrl(brief);

    if (url) {
      const opened = window.open(url, '_blank', 'noopener,noreferrer');
      if (!opened) window.location.assign(url);
      setStatus({
        title: 'Your enquiry is ready in WhatsApp.',
        text: 'Review the prefilled message and press Send in WhatsApp to submit it. Nothing is sent automatically.',
      });
    } else {
      setStatus({
        title: 'WhatsApp recipient is not configured yet.',
        text: 'Use the email alternative below to send your enquiry brief. No placeholder number has been used.',
      });
    }
  }

  function handleEmailAlternative() {
    setPreviewOpen(true);
    window.location.href = getEmailUrl('New Project Enquiry — NEk LABS', brief);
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
    options?: { type: string; autoComplete?: string }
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
            required
          />
        ) : (
          <input
            id={`field-${field}`}
            name={field}
            type={options?.type ?? 'text'}
            autoComplete={options?.autoComplete}
            className="field__control"
            placeholder={placeholder}
            value={values[field]}
            onChange={(e) => update(field, e.target.value)}
            aria-invalid={Boolean(errors[field])}
            aria-describedby={describedBy}
            required
          />
        )}
        {errors[field] && (
          <p className="field__error" id={errorId} role="alert">
            {errors[field]}
          </p>
        )}
      </div>
    );
  }

  function renderSelect(field: EnquiryField, label: string, options: string[]) {
    const errorId = `error-${field}`;
    return (
      <div className="field" key={field}>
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
          required
        >
          <option value="">Select an option</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors[field] && (
          <p className="field__error" id={errorId} role="alert">
            {errors[field]}
          </p>
        )}
      </div>
    );
  }

  return (
    <>
      <PageBanner
        index="05"
        label="Contact"
        title="LET'S BUILD SOMETHING MEANINGFUL."
        lead="Tell us what you are working on. Your details are assembled into a concise project brief, ready to send directly through WhatsApp or email."
      />

      <section className="section" aria-label="Project enquiry">
        <div className="container">
          <div className="contact-grid">
            <div className="reveal">
              <p className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                Project Enquiry
              </p>

              <form onSubmit={handleSubmit} noValidate style={{ marginTop: 32 }}>
                <div className="form-grid">
                  {renderField('fullName', 'Full Name', 'Your full name', {
                    type: 'text',
                    autoComplete: 'name',
                  })}
                  {renderField('email', 'Email Address', 'you@example.com', {
                    type: 'email',
                    autoComplete: 'email',
                  })}
                  {renderField('whatsapp', 'WhatsApp Number', 'Include country code', {
                    type: 'tel',
                    autoComplete: 'tel',
                  })}
                  {renderSelect('category', 'Project Category', projectCategories)}
                  {renderSelect('budget', 'Estimated Budget', budgetOptions)}
                  {renderSelect('timeline', 'Expected Timeline', timelineOptions)}
                  {renderField(
                    'description',
                    'Project Description',
                    'What are you building, what problem does it solve, and what would a good outcome look like?'
                  )}
                </div>

                <div className="form-actions" style={{ marginTop: 30 }}>
                  <button className="btn" type="submit">
                    Prepare WhatsApp enquiry
                    <ArrowUpRight />
                  </button>
                  <button
                    className="btn btn--ghost"
                    type="button"
                    onClick={handleEmailAlternative}
                  >
                    Send by email
                    <ArrowUpRight />
                  </button>
                </div>

                <p className="form-note">
                  <strong>Your message stays in your hands.</strong> After validation,
                  the brief opens prefilled in WhatsApp for you to review and send
                  manually. Prefer email? Use the alternative above.
                </p>

                {status && (
                  <div className="form-status" role="status" aria-live="polite">
                    <p className="form-status__title">{status.title}</p>
                    <p className="form-status__text">{status.text}</p>
                  </div>
                )}
              </form>
            </div>

            <aside className="contact-aside reveal" aria-label="Direct contact and brief">
              <div className="contact-aside__block">
                <span className="mono">01 / Direct inquiry</span>
                <a className="contact-aside__value" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </div>
              <div className="contact-aside__block">
                <span className="mono">02 / WhatsApp</span>
                <span className="contact-aside__value" style={{ color: 'var(--grey)' }}>
                  {whatsappConfigured
                    ? 'Available via the enquiry form'
                    : 'Configured at deployment'}
                </span>
              </div>
              <div className="contact-aside__block">
                <span className="mono">03 / Response</span>
                <span className="contact-aside__value" style={{ color: 'var(--grey)' }}>
                  Every enquiry is read directly by the studio.
                </span>
              </div>

              <div className="brief-preview">
                <button
                  type="button"
                  className="brief-preview__head"
                  aria-expanded={previewOpen}
                  onClick={() => setPreviewOpen((open) => !open)}
                >
                  <span>Automatic project brief</span>
                  <span>{previewOpen ? 'Hide' : 'Preview'}</span>
                </button>
                {previewOpen && (
                  <pre className="brief-preview__pre">{brief}</pre>
                )}
              </div>

              <div className="form-actions" style={{ marginTop: 18 }}>
                <button className="text-link" type="button" onClick={handleCopy}>
                  {copied ? 'Brief copied' : 'Copy brief'}
                </button>
              </div>

            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
