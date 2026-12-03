import type { MouseEvent } from 'react';
import { motion } from 'motion/react';
import { CONTACT_DETAILS, HERO_STATS } from '../../config/site';
import { trackEvent } from '../../seo';
import { HERO_CONTAINER_VARIANTS, HERO_ITEM_VARIANTS } from '../../motion/tokens';
import { SystemPipelineGraphic } from '../../components/motion/SystemPipelineGraphic';
import './HeroSection.css';

const STAT_TONES = ['cobalt', 'emerald', 'amber'] as const;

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
              AI/ML Engineer building RAG systems, LLM integrations, and Python backends.
            </motion.p>

            <motion.p className="hero-description" variants={HERO_ITEM_VARIANTS}>
              B.Tech in Artificial Intelligence and Data Science from Sri Eshwar College of
              Engineering (2022–2026). I build document-grounded retrieval pipelines, Model Context
              Protocol (MCP) tool servers, and workflow automation platforms.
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
                <span>Direct Contact</span>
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

            <div className="hero-rail-block">
              <SystemPipelineGraphic />
            </div>
          </motion.aside>

          <div className="hero-stats-band">
            {HERO_STATS.map((stat, idx) => {
              const tone = STAT_TONES[idx % STAT_TONES.length];
              return (
                <motion.div
                  key={stat.id}
                  data-tone={tone}
                  className="hairline-cell hero-stat-cell"
                  variants={HERO_ITEM_VARIANTS}
                >
                  <span className="hero-stat-index" aria-hidden="true">
                    0{idx + 1}
                  </span>
                  <span className="hero-stat-number" data-target={stat.target}>
                    {stat.target}
                    {stat.suffix ?? ''}
                  </span>
                  <span className="hero-stat-label">{stat.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
