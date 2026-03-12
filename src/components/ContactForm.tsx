import React, { useCallback, useState } from 'react';
import { useInView } from '@/hooks/useInView';
import type { ContactFormData, FormErrors } from '@/types';
import styles from './ContactForm.module.css';

const INITIAL_FORM: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
  newsletter: false,
};

function validate(data: ContactFormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your full name (minimum 2 characters).';
  }

  if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.subject) {
    errors.subject = 'Please select a subject.';
  }

  if (!data.message.trim() || data.message.trim().length < 20) {
    errors.message = 'Your message should be at least 20 characters.';
  }

  return errors;
}

export const ContactForm: React.FC = () => {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Set<keyof ContactFormData>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value, type } = event.target;
      const checked = type === 'checkbox' ? (event.target as HTMLInputElement).checked : undefined;
      setForm((previous) => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));

      if (touched.has(name as keyof ContactFormData)) {
        setErrors((previous) => ({ ...previous, [name]: undefined }));
      }
    },
    [touched]
  );

  const handleBlur = useCallback(
    (name: keyof ContactFormData) => {
      setTouched((previous) => new Set([...previous, name]));
      const nextErrors = validate({ ...form });
      setErrors((previous) => ({ ...previous, [name]: nextErrors[name] }));
    },
    [form]
  );

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();
      const nextErrors = validate(form);

      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        setTouched(new Set(Object.keys(form) as (keyof ContactFormData)[]));
        const firstError = Object.keys(nextErrors)[0];
        document.getElementById(`field-${firstError}`)?.focus();
        return;
      }

      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1400));
      setLoading(false);
      setSubmitted(true);
    },
    [form]
  );

  if (submitted) {
    return (
      <section id="contact" className={styles.section}>
        <div className="section-container">
          <div className={styles.success} role="alert" aria-live="assertive">
            <span className={styles.successIcon} aria-hidden="true">
              OK
            </span>
            <h2 className={styles.successTitle}>Message Received</h2>
            <p className={styles.successText}>
              Thank you, <strong>{form.name.split(' ')[0]}</strong>. We&apos;ll be in touch within 24 hours.
              {form.newsletter && " You have also been added to our newsletter."}
            </p>
            <button
              className={styles.resetBtn}
              onClick={() => {
                setForm(INITIAL_FORM);
                setErrors({});
                setTouched(new Set());
                setSubmitted(false);
              }}
            >
              Send Another Message
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className={styles.section} aria-label="Contact BMW Fan Site">
      <div className="section-container">
        <div ref={ref} className={`${styles.grid} ${inView ? styles.gridVisible : ''}`}>
          <div className={styles.leftPanel}>
            <div className={styles.sectionLabel}>Get In Touch</div>
            <h2 className={styles.title}>
              CONNECT
              <br />
              WITH US
            </h2>
            <p className={styles.intro}>
              Questions, suggestions, or just want to talk BMW? We&apos;d love to hear from a fellow enthusiast.
            </p>

            <div className={styles.infoList} aria-label="Contact information">
              {[
                { icon: '01', label: 'Response Time', value: 'Within 24 hours' },
                { icon: '02', label: 'Community', value: 'Join 40k+ BMW fans' },
                { icon: '03', label: 'Newsletter', value: 'Weekly BMW insights' },
              ].map((item) => (
                <div key={item.label} className={styles.infoItem}>
                  <span className={styles.infoIcon} aria-hidden="true">
                    {item.icon}
                  </span>
                  <div>
                    <span className={styles.infoLabel}>{item.label}</span>
                    <span className={styles.infoValue}>{item.value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.decorLine} aria-hidden="true" />
          </div>

          <div className={styles.formPanel}>
            <form className={styles.form} onSubmit={handleSubmit} noValidate aria-label="Contact form">
              <div className={styles.row}>
                <FormField
                  id="field-name"
                  label="Full Name"
                  name="name"
                  type="text"
                  value={form.name}
                  error={touched.has('name') ? errors.name : undefined}
                  autoComplete="name"
                  placeholder="Your full name"
                  onChange={handleChange}
                  onBlur={() => handleBlur('name')}
                  required
                />
                <FormField
                  id="field-email"
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  error={touched.has('email') ? errors.email : undefined}
                  autoComplete="email"
                  placeholder="you@email.com"
                  onChange={handleChange}
                  onBlur={() => handleBlur('email')}
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="field-subject" className={styles.label}>
                  Subject <span aria-label="required">*</span>
                </label>
                <select
                  id="field-subject"
                  name="subject"
                  value={form.subject}
                  className={`${styles.input} ${touched.has('subject') && errors.subject ? styles.inputError : ''}`}
                  onChange={handleChange}
                  onBlur={() => handleBlur('subject')}
                  aria-required="true"
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                >
                  <option value="">Select a topic...</option>
                  <option>General Enquiry</option>
                  <option>Model Information</option>
                  <option>Content Suggestion</option>
                  <option>Partnership and Press</option>
                  <option>Technical Feedback</option>
                </select>
                {touched.has('subject') && errors.subject && (
                  <span id="error-subject" className={styles.errorMsg} role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="field-message" className={styles.label}>
                  Message <span aria-label="required">*</span>
                </label>
                <textarea
                  id="field-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  className={`${styles.input} ${styles.textarea} ${touched.has('message') && errors.message ? styles.inputError : ''}`}
                  placeholder="Share your thoughts, questions, or passion for BMW..."
                  onChange={handleChange}
                  onBlur={() => handleBlur('message')}
                  aria-required="true"
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                <div className={styles.charCount} aria-live="polite">
                  {form.message.length} characters {form.message.length < 20 ? `(${20 - form.message.length} more needed)` : '(ready)'}
                </div>
                {touched.has('message') && errors.message && (
                  <span id="error-message" className={styles.errorMsg} role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="newsletter"
                  checked={form.newsletter}
                  onChange={handleChange}
                  className={styles.checkbox}
                />
                <span className={styles.checkboxCustom} aria-hidden="true" />
                <span className={styles.checkboxText}>
                  Subscribe to the BMW Fan newsletter - weekly content, model news, and exclusives.
                </span>
              </label>

              <button
                type="submit"
                className={`${styles.submitBtn} ${loading ? styles.submitLoading : ''}`}
                aria-label={loading ? 'Sending your message...' : 'Send message'}
                disabled={loading}
              >
                {loading ? (
                  <span className={styles.loadingDots} aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                ) : (
                  <span>Send Message</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

interface FormFieldProps {
  id: string;
  label: string;
  name: string;
  type: string;
  value: string;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: () => void;
}

const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  name,
  type,
  value,
  error,
  placeholder,
  autoComplete,
  required,
  onChange,
  onBlur,
}) => (
  <div className={styles.field}>
    <label htmlFor={id} className={styles.label}>
      {label} {required && <span aria-label="required">*</span>}
    </label>
    <input
      id={id}
      name={name}
      type={type}
      value={value}
      className={`${styles.input} ${error ? styles.inputError : ''}`}
      placeholder={placeholder}
      autoComplete={autoComplete}
      onChange={onChange}
      onBlur={onBlur}
      aria-required={required}
      aria-invalid={!!error}
      aria-describedby={error ? `error-${name}` : undefined}
    />
    {error && (
      <span id={`error-${name}`} className={styles.errorMsg} role="alert">
        {error}
      </span>
    )}
  </div>
);
