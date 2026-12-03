import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  GRID_CELL_VARIANTS,
  SECTION_STAGGER_CONTAINER,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
} from '../../motion/tokens';
import './AboutSection.css';

interface CapabilityCell {
  code: string;
  tone: 'cobalt' | 'violet' | 'cyan' | 'emerald';
  title: string;
  summary: string;
  stack: string;
  iconClass: string;
}

interface HighlightRow {
  label: string;
  value: string;
}

const CAPABILITIES: CapabilityCell[] = [
  {
    code: '01',
    tone: 'cobalt',
    title: 'Grounded Intelligence',
    summary:
      'Build retrieval-based AI systems that connect LLM responses to relevant source information.',
    stack: 'RAG · Retrieval · Contextual Grounding',
    iconClass: 'fas fa-database',
  },
  {
    code: '02',
    tone: 'violet',
    title: 'Connected Systems',
    summary:
      'Integrate external platforms and application capabilities through APIs and structured MCP tools.',
    stack: 'MCP · REST APIs · Tool Integration',
    iconClass: 'fas fa-project-diagram',
  },
  {
    code: '03',
    tone: 'cyan',
    title: 'Practical Engineering',
    summary:
      'Develop backend services and automate application workflows using Python and databases.',
    stack: 'Python · Backend · Workflow Automation',
    iconClass: 'fas fa-code',
  },
  {
    code: '04',
    tone: 'emerald',
    title: 'Reliability & Validation',
    summary:
      'Focus on response validation, unsupported-query handling, error handling, and testing.',
    stack: 'Guardrails · Validation · Testing',
    iconClass: 'fas fa-shield-alt',
  },
];

const HIGHLIGHTS: HighlightRow[] = [
  { label: 'Role', value: 'AIML Engineer at Teceze Ltd' },
  { label: 'Degree', value: 'B.Tech AI & Data Science (2022–2026)' },
  { label: 'Focus', value: 'RAG, LLM Workflows, MCP & Python APIs' },
];

export function AboutSection() {
  const [activeCode, setActiveCode] = useState<string>('01');

  return (
    <section
      id="about"
      className="section-band about-section"
      aria-label="About Kawin Prabhakaran — AI and Data Science Engineer"
      itemScope
      itemType="https://schema.org/Person"
    >
      <div className="container">
        <div className="section-header-bar">
          <div className="section-heading-group">
            <span className="section-index">01 / Background</span>
            <h2 className="section-title">Who I Am</h2>
          </div>
          <Link to="/about" className="btn btn-secondary btn-with-arrow">
            <span>Read More About Me</span>
            <i className="fas fa-arrow-right btn-arrow" aria-hidden="true" />
          </Link>
        </div>

        <motion.div
          className="hairline-grid about-grid"
          variants={SECTION_STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <motion.div className="hairline-cell about-narrative-cell" variants={GRID_CELL_VARIANTS}>
            <p className="about-intro" itemProp="description">
              I’m someone who prefers to understand before acting. I enjoy questioning assumptions,
              looking at problems from different perspectives, and finding practical ways to turn
              ideas into something useful.
            </p>
            <p className="about-body">
              That mindset shapes how I approach engineering. I look beyond the code to understand
              the people, processes, and purpose behind a problem. To me, good solutions come from
              asking the right questions, making thoughtful decisions, and choosing technology that
              genuinely fits the need.
            </p>
            <p className="about-body">
              I value experiences that challenge what I know and broaden how I see things. I try to
              take ownership, learn through doing, and stay open to unfamiliar problems. I see
              growth as a continuous process built through curiosity, consistency, and the
              willingness to step beyond what is familiar.
            </p>

            <dl className="about-facts-list">
              {HIGHLIGHTS.map((row) => (
                <div key={row.label} className="about-fact-row">
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <div className="about-capabilities-grid">
            {CAPABILITIES.map((item) => {
              const isActive = activeCode === item.code;
              return (
                <motion.button
                  key={item.code}
                  type="button"
                  data-tone={item.tone}
                  variants={GRID_CELL_VARIANTS}
                  className={`hairline-cell capability-cell${isActive ? ' active' : ''}`}
                  onClick={() => setActiveCode(item.code)}
                  onMouseEnter={() => setActiveCode(item.code)}
                  aria-pressed={isActive}
                >
                  {isActive && (
                    <motion.span
                      layoutId="about-capability-indicator"
                      className="capability-active-bar"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                    />
                  )}
                  <div className="capability-top">
                    <span className="capability-code">{item.code}</span>
                    <span className="capability-icon-pill">
                      <i className={item.iconClass} aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="capability-title">{item.title}</h3>
                  <p className="capability-summary">{item.summary}</p>
                  <span className="capability-stack">{item.stack}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
