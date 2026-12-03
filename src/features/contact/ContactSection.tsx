import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from 'motion/react';
import { CONTACT_DETAILS, SOCIAL_LINKS } from '../../config/site';
import { submitContactMessage } from '../../services/contactService';
import { trackEvent } from '../../seo';
import { EASE_IN_OUT, EASE_OUT } from '../../motion/tokens';
import { AnimatedCheckmark } from '../../components/motion/AnimatedCheckmark';
import { contactSchema, type ContactFormValues } from './schema';
import './ContactSection.css';

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error';

export function ContactSection() {
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [submitError, setSubmitError] = useState<string>('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const resetTimerRef = useRef<number | undefined>(undefined);
  const copyTimerRef = useRef<number | undefined>(undefined);
  const abortControllerRef = useRef<AbortController | null>(null);
  const reduceMotion = useReducedMotion();
  const formControls = useAnimationControls();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: '',
    },
  });

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== undefined) {
        window.clearTimeout(resetTimerRef.current);
      }
      if (copyTimerRef.current !== undefined) {
        window.clearTimeout(copyTimerRef.current);
      }
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      if (copyTimerRef.current !== undefined) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedField(null);
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const onInvalid = () => {
    if (!reduceMotion) {
      void formControls.start({
        x: [0, -8, 8, -5, 5, 0],
        transition: { duration: 0.32, ease: EASE_IN_OUT },
      });
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setStatus('sending');
    setSubmitError('');

    try {
      await submitContactMessage({ ...values, phone: values.phone ?? '' }, controller.signal);
      trackEvent('contact_form_submit', { status: 'success' });
      setStatus('sent');

      resetTimerRef.current = window.setTimeout(() => {
        setStatus('idle');
        reset();
      }, 2000);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }
      setStatus('error');
      setSubmitError(
        error instanceof Error ? error.message : 'Unable to send your message. Please try again.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="section-band contact-section"
      aria-label="Contact Kawin Prabhakaran"
      itemScope
      itemType="https://schema.org/ContactPage"
    >
      <div className="container">
        <div className="section-header-bar">
          <div className="section-heading-group">
            <span className="section-index" data-tone="emerald">
              08 / Contact
            </span>
            <h2 className="section-title">Direct Contact</h2>
          </div>
          <p className="section-lead">
            Reach out directly for AI/ML engineering roles, technical consulting, or collaboration.
          </p>
        </div>

        <div className="hairline-grid contact-grid">
          <div className="contact-info-rail">
            <div className="hairline-cell contact-channel-cell" data-tone="cobalt">
              <div className="channel-top">
                <span className="channel-label">Email</span>
                <motion.button
                  type="button"
                  className={`copy-inline-btn${copiedField === 'email' ? ' copied' : ''}`}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleCopy('email', CONTACT_DETAILS.email)}
                  aria-label={copiedField === 'email' ? 'Email copied' : 'Copy email address'}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copiedField === 'email' ? (
                      <motion.span
                        key="copied"
                        className="copy-btn-inner"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.14, ease: EASE_OUT }}
                      >
                        <AnimatedCheckmark />
                        <span>Copied</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        className="copy-btn-inner"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.14, ease: EASE_OUT }}
                      >
                        <i className="far fa-copy" aria-hidden="true" />
                        <span>Copy</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
              <a href={`mailto:${CONTACT_DETAILS.email}`} className="channel-value">
                {CONTACT_DETAILS.email}
              </a>
            </div>

            <div className="hairline-cell contact-channel-cell" data-tone="emerald">
              <div className="channel-top">
                <span className="channel-label">Phone</span>
                <motion.button
                  type="button"
                  className={`copy-inline-btn${copiedField === 'phone' ? ' copied' : ''}`}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleCopy('phone', CONTACT_DETAILS.phoneDisplay)}
                  aria-label={copiedField === 'phone' ? 'Phone number copied' : 'Copy phone number'}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copiedField === 'phone' ? (
                      <motion.span
                        key="copied"
                        className="copy-btn-inner"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.14, ease: EASE_OUT }}
                      >
                        <AnimatedCheckmark />
                        <span>Copied</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        className="copy-btn-inner"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.14, ease: EASE_OUT }}
                      >
                        <i className="far fa-copy" aria-hidden="true" />
                        <span>Copy</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
              <a href={CONTACT_DETAILS.phoneHref} className="channel-value channel-phone">
                {CONTACT_DETAILS.phoneDisplay}
              </a>
            </div>

            <div className="hairline-cell contact-socials-cell">
              <span className="channel-label">Profiles</span>
              <div className="contact-social-list">
                {SOCIAL_LINKS.map((link, idx) => {
                  const tones = ['violet', 'cobalt', 'coral'] as const;
                  const tone = tones[idx % tones.length];
                  return (
                    <a
                      key={link.id}
                      data-tone={tone}
                      href={link.href}
                      className="social-row-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.label} (${link.handle})`}
                    >
                      <span className="social-row-left">
                        <i className={link.iconClass} aria-hidden="true" />
                        <span className="social-row-name">{link.label}</span>
                      </span>
                      <span className="social-row-right">
                        <span className="social-row-handle">{link.handle}</span>
                        <i className="fas fa-arrow-up-right-from-square" aria-hidden="true" />
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <motion.form
            className="hairline-cell contact-form"
            id="contactForm"
            noValidate
            onSubmit={handleSubmit(onSubmit, onInvalid)}
            animate={formControls}
          >
            <div className="form-header">
              <h3 className="form-title">Send a Message</h3>
              <p className="form-required-note">All fields are required.</p>
            </div>

            <div className="form-row-two">
              <div className="form-field">
                <label htmlFor="name" className="field-label">
                  Your Name <span aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  className={`field-input${errors.name ? ' is-error' : ''}`}
                  placeholder="Jane Doe"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  {...register('name')}
                />
                {errors.name && (
                  <span id="name-error" className="form-error" role="alert">
                    {errors.name.message}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="email" className="field-label">
                  Your Email <span aria-hidden="true">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  className={`field-input${errors.email ? ' is-error' : ''}`}
                  placeholder="you@company.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  {...register('email')}
                />
                {errors.email && (
                  <span id="email-error" className="form-error" role="alert">
                    {errors.email.message}
                  </span>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="phone" className="field-label">
                Your Mobile Number <span aria-hidden="true">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                className={`field-input${errors.phone ? ' is-error' : ''}`}
                placeholder="+91 98765 43210"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                {...register('phone')}
              />
              {errors.phone && (
                <span id="phone-error" className="form-error" role="alert">
                  {errors.phone.message}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="message" className="field-label">
                Your Message <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="message"
                rows={4}
                className={`field-input field-textarea${errors.message ? ' is-error' : ''}`}
                placeholder="Share project details, role scope, or timeline."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                {...register('message')}
              />
              {errors.message && (
                <span id="message-error" className="form-error" role="alert">
                  {errors.message.message}
                </span>
              )}
            </div>

            <div className="form-submit-row">
              <motion.button
                type="submit"
                className={`btn btn-primary btn-full${status === 'sent' ? ' btn-sent' : ''}`}
                disabled={status === 'sending' || status === 'sent'}
                whileTap={{ scale: 0.985 }}
              >
                {status === 'sending' && (
                  <>
                    <i className="fas fa-spinner fa-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                )}
                {status === 'sent' && (
                  <>
                    <AnimatedCheckmark />
                    <span>Message Sent!</span>
                  </>
                )}
                {(status === 'idle' || status === 'error') && (
                  <>
                    <span>Send Message</span>
                    <i className="fas fa-paper-plane" aria-hidden="true" />
                  </>
                )}
              </motion.button>

              {status === 'error' && submitError && (
                <p className="form-submit-error" role="alert">
                  {submitError}
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
