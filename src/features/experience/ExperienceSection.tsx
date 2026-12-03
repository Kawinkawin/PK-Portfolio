import { useCallback, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { EXPERIENCE_ITEMS } from './data';
import { ExperienceModal } from './ExperienceModal';
import type { ExperienceItem } from './types';
import { EASE_OUT, VIEWPORT_ONCE } from '../../motion/tokens';
import './ExperienceSection.css';

const EXPERIENCE_TONES = ['emerald', 'amber', 'cyan'] as const;

export function ExperienceSection() {
  const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null);
  const [selectedTone, setSelectedTone] = useState<string>('emerald');
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.78', 'end 0.6'],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const handleOpen = (item: ExperienceItem, tone: string, buttonEl: HTMLButtonElement) => {
    triggerRef.current = buttonEl;
    setSelectedTone(tone);
    setSelectedExperience(item);
  };

  const handleClose = useCallback(() => {
    setSelectedExperience(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  return (
    <>
      <section id="internships" className="section-band experience-section">
        <div className="container">
          <div className="section-header-bar">
            <div className="section-heading-group">
              <span className="section-index" data-tone="emerald">
                02 / Experience Timeline
              </span>
              <h2 className="section-title">Professional Experience</h2>
            </div>
            <p className="section-lead">
              Chronological engineering timeline. Select any milestone to inspect full scope and
              deliverables.
            </p>
          </div>

          <div className="timeline-shell" ref={timelineRef}>
            {/* Continuous vertical spine with scroll-linked multi-tone progress */}
            <div className="timeline-spine-wrap" aria-hidden="true">
              <div className="timeline-spine-track" />
              <motion.div
                className="timeline-spine-fill"
                style={{ scaleY: reduceMotion ? 1 : spineScaleY }}
              />
            </div>

            <div className="timeline-list">
              {EXPERIENCE_ITEMS.map((item, idx) => {
                const tone = EXPERIENCE_TONES[idx % EXPERIENCE_TONES.length];
                return (
                  <motion.div
                    key={item.id}
                    className="timeline-entry"
                    data-tone={tone}
                    initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: reduceMotion ? 0 : 0.34,
                      delay: reduceMotion ? 0 : idx * 0.06,
                      ease: EASE_OUT,
                    }}
                  >
                    {/* Left Chronological Meta Column (desktop) */}
                    <div className="timeline-date-col">
                      <span className="timeline-step-tag">0{idx + 1}</span>
                      <span className="timeline-period">{item.tileDuration}</span>
                      {item.status && (
                        <span className="status-pill">
                          <span className="status-dot" aria-hidden="true" />
                          <span>{item.status}</span>
                        </span>
                      )}
                    </div>

                    {/* Center Axis Node & Connector */}
                    <div className="timeline-axis-col" aria-hidden="true">
                      <motion.div
                        className={`timeline-node${item.status ? ' is-current' : ''}`}
                        initial={reduceMotion ? { scale: 1 } : { scale: 0.65, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={VIEWPORT_ONCE}
                        transition={{ duration: 0.28, delay: 0.05, ease: EASE_OUT }}
                      >
                        {item.status && !reduceMotion && <span className="timeline-node-pulse" />}
                        <span className="timeline-node-core" />
                      </motion.div>
                      <motion.span
                        className="timeline-connector"
                        initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={VIEWPORT_ONCE}
                        transition={{ duration: 0.28, delay: 0.1, ease: EASE_OUT }}
                      />
                    </div>

                    {/* Right Interactive Milestone Card */}
                    <motion.button
                      type="button"
                      className="exp-tile timeline-card"
                      id={item.id}
                      whileHover={reduceMotion ? undefined : { y: -2 }}
                      whileTap={{ scale: 0.99 }}
                      transition={{ duration: 0.16, ease: EASE_OUT }}
                      onClick={(e) => handleOpen(item, tone, e.currentTarget)}
                    >
                      <div className="timeline-card-accent" aria-hidden="true" />

                      <div className="timeline-card-body">
                        <div className="timeline-card-head">
                          <div className="timeline-role-group">
                            <div className="timeline-role-icon" aria-hidden="true">
                              <i className={item.iconClass} />
                            </div>
                            <div>
                              <h3>{item.role}</h3>
                              <span className="exp-tile-company">{item.company}</span>
                            </div>
                          </div>

                          {/* Mobile-only duration & status */}
                          <div className="timeline-mobile-meta">
                            {item.status && (
                              <span className="status-pill">
                                <span className="status-dot" aria-hidden="true" />
                                <span>{item.status}</span>
                              </span>
                            )}
                            <span className="exp-tile-duration">{item.tileDuration}</span>
                          </div>
                        </div>

                        <ul className="timeline-highlights">
                          {item.details.slice(0, 2).map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>

                        <div className="exp-tile-footer">
                          <div className="exp-tile-techs">
                            {item.techs.slice(0, 4).map((tech) => (
                              <span key={tech} className="chip-tag">
                                {tech}
                              </span>
                            ))}
                            {item.techs.length > 4 && (
                              <span className="chip-tag">+{item.techs.length - 4}</span>
                            )}
                          </div>
                          <span className="exp-tile-action">
                            <span>View Role Details</span>
                            <i className="fas fa-arrow-right" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ExperienceModal experience={selectedExperience} tone={selectedTone} onClose={handleClose} />
    </>
  );
}
