import { motion } from 'motion/react';
import { EDUCATION_ITEMS } from './data';
import { GRID_CELL_VARIANTS, SECTION_STAGGER_CONTAINER, VIEWPORT_ONCE } from '../../motion/tokens';
import './EducationSection.css';

const EDUCATION_TONES = ['cobalt', 'emerald', 'amber'] as const;

export function EducationSection() {
  return (
    <section id="education" className="section-band education-section">
      <div className="container">
        <div className="section-header-bar">
          <div className="section-heading-group">
            <span className="section-index" data-tone="amber">
              03 / Education
            </span>
            <h2 className="section-title">Academic Background</h2>
          </div>
        </div>

        <motion.div
          className="hairline-grid education-grid"
          variants={SECTION_STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          {EDUCATION_ITEMS.map((item, idx) => {
            const tone = EDUCATION_TONES[idx % EDUCATION_TONES.length];
            return (
              <motion.div
                key={item.id}
                data-tone={tone}
                variants={GRID_CELL_VARIANTS}
                className={`hairline-cell education-card${item.featured ? ' featured' : ''}`}
              >
                <div className="education-accent-bar" aria-hidden="true" />

                <div className="education-card-body">
                  <div className="education-top">
                    <span className="education-index">0{idx + 1}</span>
                    <div className="education-icon">
                      <i className={item.iconClass} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="education-main">
                    <h3>{item.degree}</h3>
                    <p className="institution">{item.institution}</p>
                  </div>

                  <dl className="education-details">
                    <div className="detail-item">
                      <dt className="detail-label">{item.label}</dt>
                      <dd className="detail-value">{item.period}</dd>
                    </div>
                  </dl>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
