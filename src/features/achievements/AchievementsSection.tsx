import { motion } from 'motion/react';
import { ACHIEVEMENTS } from './data';
import { GRID_CELL_VARIANTS, SECTION_STAGGER_CONTAINER, VIEWPORT_ONCE } from '../../motion/tokens';
import './AchievementsSection.css';

const ACHIEVEMENT_TONES = ['amber', 'cobalt', 'emerald', 'violet'] as const;

export function AchievementsSection() {
  return (
    <section id="achievements" className="section-band achievements-section">
      <div className="container">
        <div className="section-header-bar">
          <div className="section-heading-group">
            <span className="section-index" data-tone="amber">
              07 / Recognition
            </span>
            <h2 className="section-title">Recognition</h2>
          </div>
        </div>

        <motion.div
          className="hairline-grid achievements-grid"
          variants={SECTION_STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          {ACHIEVEMENTS.map((item, idx) => {
            const tone = ACHIEVEMENT_TONES[idx % ACHIEVEMENT_TONES.length];
            return (
              <motion.div
                key={item.id}
                data-tone={tone}
                variants={GRID_CELL_VARIANTS}
                className="hairline-cell achievement-card"
              >
                <div className="achievement-top">
                  <span className="achievement-index">0{idx + 1}</span>
                  <div className="achievement-icon">
                    <i className={item.iconClass} aria-hidden="true" />
                  </div>
                </div>
                <div className="achievement-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
