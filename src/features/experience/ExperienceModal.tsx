import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_OUT } from '../../motion/tokens';
import type { ExperienceItem } from './types';

interface ExperienceModalProps {
  experience: ExperienceItem | null;
  tone?: string;
  onClose: () => void;
}

export function ExperienceModal({ experience, tone = 'emerald', onClose }: ExperienceModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = experience !== null;
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <motion.div
      className={`exp-modal-overlay${isOpen ? ' active' : ''}`}
      id="expModalOverlay"
      data-tone={tone}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-labelledby="expModalRole"
      animate={{ opacity: isOpen ? 1 : 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_OUT }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <motion.div
        className="exp-modal"
        initial={false}
        animate={
          isOpen
            ? { opacity: 1, scale: 1, y: 0 }
            : reduceMotion
              ? { opacity: 0, scale: 1, y: 0 }
              : { opacity: 0, scale: 0.96, y: 12 }
        }
        transition={{ duration: reduceMotion ? 0 : 0.24, ease: EASE_OUT }}
      >
        <div className="exp-modal-top-bar">
          <span className="exp-modal-kicker">Role Details</span>
          <motion.button
            ref={closeButtonRef}
            type="button"
            className="exp-modal-close"
            id="expModalClose"
            aria-label="Close modal"
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
          >
            <i className="fas fa-times" aria-hidden="true" />
          </motion.button>
        </div>

        {experience && (
          <div className="exp-modal-content">
            <div className="exp-modal-header">
              <div className="exp-modal-icon" id="expModalIcon">
                <i className={experience.iconClass} aria-hidden="true" />
              </div>
              <div className="exp-modal-title-wrap">
                <h3 id="expModalRole">{experience.role}</h3>
                <div className="exp-modal-meta-row">
                  <span className="exp-modal-company" id="expModalCompany">
                    {experience.company}
                  </span>
                  <span className="exp-modal-duration" id="expModalDuration">
                    {experience.modalDuration}
                  </span>
                </div>
              </div>
            </div>

            <div className="exp-modal-body">
              <div className="exp-modal-section">
                <h4>Key Responsibilities</h4>
                <ul className="exp-modal-list" id="expModalList">
                  {experience.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>

              {experience.techs.length > 0 && (
                <div className="exp-modal-section" id="expModalTechs">
                  <h4>Tech Stack</h4>
                  <div className="exp-modal-techs">
                    {experience.techs.map((tech) => (
                      <span key={tech} className="chip-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
