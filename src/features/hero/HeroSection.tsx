import type { MouseEvent } from 'react';
import { motion } from 'motion/react';
import { CONTACT_DETAILS } from '../../config/site';
import { trackEvent } from '../../seo';
import { HERO_CONTAINER_VARIANTS, HERO_ITEM_VARIANTS } from '../../motion/tokens';
import { SystemPipelineGraphic } from '../../components/motion/SystemPipelineGraphic';
import './HeroSection.css';

export function HeroSection() {
  const handleScrollToSection = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero-section" aria-label="Introduction">
      <div className="container">
        <motion.div
          className="hairline-grid hero-grid"
          variants={HERO_CONTAINER_VARIANTS}
          initial="hidden"
          animate="visible"
        >
          <div className="hairline-cell hero-primary-cell">
            <div className="hero-spectrum-bar" aria-hidden="true" />

            <motion.div className="hero-status-row" variants={HERO_ITEM_VARIANTS}>
              <span className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                <span>AIML Engineer · Teceze Ltd</span>
              </span>
              <span className="hero-location-meta">{CONTACT_DETAILS.location}</span>
            </motion.div>

            <motion.h1 className="hero-title" variants={HERO_ITEM_VARIANTS}>
              Kawin Prabhakaran
            </motion.h1>

            <motion.p className="hero-value-prop" variants={HERO_ITEM_VARIANTS}>
              Building Practical AI Systems with Generative AI, RAG &amp; MCP.
            </motion.p>

            <motion.p className="hero-description" variants={HERO_ITEM_VARIANTS}>
              I am an AI/ML Engineer focused on developing practical LLM applications,
              document-grounded knowledge assistants, MCP-based integrations, and Python backend
              systems.
            </motion.p>

            <motion.div className="hero-actions" variants={HERO_ITEM_VARIANTS}>
              <motion.a
                href="#projects"
                className="btn btn-primary btn-with-arrow"
                whileTap={{ scale: 0.97 }}
                onClick={(e) => handleScrollToSection(e, 'projects')}
              >
                <span>Explore Projects</span>
                <i className="fas fa-arrow-right btn-arrow" aria-hidden="true" />
              </motion.a>

              <motion.a
                href={CONTACT_DETAILS.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                whileTap={{ scale: 0.97 }}
                onClick={() => trackEvent('resume_download', { location: 'hero' })}
              >
                <i className="fas fa-download" aria-hidden="true" />
                <span>Download Resume</span>
              </motion.a>

              <a
                href="#contact"
                className="hero-text-action"
                onClick={(e) => handleScrollToSection(e, 'contact')}
              >
                <span>Contact Me</span>
                <i className="fas fa-arrow-down" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          <motion.aside
            className="hairline-cell hero-rail"
            aria-label="Profile Summary"
            variants={HERO_ITEM_VARIANTS}
          >
            <div className="hero-rail-block" data-tone="emerald">
              <span className="rail-label">Current Role</span>
              <p className="rail-value">AIML Engineer</p>
              <p className="rail-sub">Teceze Ltd · March 2026 – Present</p>
            </div>

            <div className="hero-rail-block" data-tone="cobalt">
              <span className="rail-label">Education</span>
              <p className="rail-value">B.Tech AI &amp; Data Science</p>
              <p className="rail-sub">Sri Eshwar College of Engineering (2022–2026)</p>
            </div>

            <div className="hero-rail-block" data-tone="violet">
              <span className="rail-label">Core Focus</span>
              <p className="rail-value">RAG · MCP · Python</p>
              <p className="rail-sub">LLM workflows &amp; backend automation</p>
            </div>
          </motion.aside>

          <div
            className="hairline-cell"
            style={{ gridColumn: '1 / -1', padding: 'var(--space-6)' }}
          >
            <SystemPipelineGraphic />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
