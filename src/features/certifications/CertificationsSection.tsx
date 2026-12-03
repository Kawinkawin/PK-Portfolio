import { motion, useReducedMotion } from 'motion/react';
import { CERTIFICATIONS } from './data';
import {
  EASE_OUT,
  GRID_CELL_VARIANTS,
  SECTION_STAGGER_CONTAINER,
  VIEWPORT_ONCE,
} from '../../motion/tokens';
import './CertificationsSection.css';

const CERT_TONES = [
  'violet',
  'emerald',
  'amber',
  'cyan',
  'cobalt',
  'coral',
  'emerald',
  'amber',
  'cyan',
] as const;

export function CertificationsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="certifications" className="section-band certifications-section">
      <div className="container">
        <div className="section-header-bar">
          <div className="section-heading-group">
            <span className="section-index" data-tone="coral">
              06 / Certifications &amp; Courses
            </span>
            <h2 className="section-title">Certifications &amp; Professional Learning</h2>
          </div>
          <p className="section-lead">
            Professional certifications, technical accreditations, and course completions covering
            software development, databases, cloud computing, data science, and Generative AI.
          </p>
        </div>

        <motion.div
          className="hairline-grid credentials-grid"
          variants={SECTION_STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          {CERTIFICATIONS.map((cert, idx) => {
            const tone = CERT_TONES[idx % CERT_TONES.length];
            return (
              <motion.article
                key={cert.id}
                data-tone={tone}
                variants={GRID_CELL_VARIANTS}
                whileHover={reduceMotion ? undefined : { y: -2 }}
                transition={{ duration: 0.16, ease: EASE_OUT }}
                className="hairline-cell credential-card"
              >
                <div className="credential-tone-bar" aria-hidden="true" />
                <div className="credential-body">
                  <div className="credential-top">
                    <span className="credential-number">{cert.number}</span>
                    <span className="credential-year">{cert.year}</span>
                  </div>

                  <div className="credential-org-row">
                    <span className="credential-org-icon" aria-hidden="true">
                      <i className={cert.iconClass} />
                    </span>
                    <span className="credential-org">{cert.organization}</span>
                  </div>

                  <h3 className="credential-title">{cert.title}</h3>
                  <p className="credential-desc">{cert.description}</p>

                  <div className="credential-footer">
                    <div className="credential-tags">
                      {cert.tags.map((tag) => (
                        <span key={tag} className="chip-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="credential-link"
                      >
                        <span>Verify Credential</span>
                        <i className="fas fa-external-link-alt" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="credential-status">Completed · {cert.year}</span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
