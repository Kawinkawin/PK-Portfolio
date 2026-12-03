import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES } from './data';
import {
  GRID_CELL_VARIANTS,
  SECTION_STAGGER_CONTAINER,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
} from '../../motion/tokens';
import './SkillsSection.css';

const SKILL_TONES = ['cyan', 'cobalt', 'violet', 'emerald', 'amber'] as const;

export function SkillsSection() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(SKILL_CATEGORIES[0]?.id ?? '');

  return (
    <section
      id="skills"
      className="section-band skills-section"
      aria-label="Technical Skills — Machine Learning, AI, Backend and Cloud"
    >
      <div className="container">
        <div className="section-header-bar">
          <div className="section-heading-group">
            <span className="section-index" data-tone="cyan">
              05 / Technical Skills
            </span>
            <h2 className="section-title">Technical Skills</h2>
          </div>
          <p className="section-lead">
            Languages, retrieval frameworks, integration protocols, and data tools used in builds.
          </p>
        </div>

        <motion.div
          className="hairline-grid skills-grid"
          variants={SECTION_STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          {SKILL_CATEGORIES.map((category, idx) => {
            const isActive = activeCategoryId === category.id;
            const tone = SKILL_TONES[idx % SKILL_TONES.length];
            return (
              <motion.div
                key={category.id}
                data-tone={tone}
                variants={GRID_CELL_VARIANTS}
                className={`hairline-cell skill-category-cell${idx < 2 ? ' span-6' : ' span-4'}${isActive ? ' active' : ''}`}
                onMouseEnter={() => setActiveCategoryId(category.id)}
                onClick={() => setActiveCategoryId(category.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-category-bar"
                    className="skill-active-bar"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                  />
                )}
                <div className="category-top">
                  <span className="category-index">S0{idx + 1}</span>
                  <span className="category-icon-pill">
                    <i className={category.iconClass} aria-hidden="true" />
                  </span>
                </div>

                <h3 className="category-title">{category.title}</h3>

                <ul className="skill-tags-list">
                  {category.items.map((item) => (
                    <li key={item.name} className="chip-tag">
                      <i className={item.iconClass} aria-hidden="true" />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
