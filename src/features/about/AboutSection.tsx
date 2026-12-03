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
    code: 'A1',
    tone: 'cobalt',
    title: 'RAG & Grounded Retrieval',
    summary:
      'Document chunking, embeddings, vector similarity search, and out-of-scope validation.',
    stack: 'Python · Embeddings · Vector Search · Prompt Rules',
    iconClass: 'fas fa-layer-group',
  },
  {
    code: 'A2',
    tone: 'violet',
    title: 'MCP Tool Integrations',
    summary: 'Typed Python MCP servers wrapping REST endpoints with Asyncio handlers.',
    stack: 'Model Context Protocol · Python MCP SDK · Asyncio',
    iconClass: 'fas fa-cubes',
  },
  {
    code: 'A3',
    tone: 'cyan',
    title: 'Python & API Backends',
    summary: 'Flask, Django, SQL databases, RBAC permissions, and internal workflow automation.',
    stack: 'Python · Flask · Django · PostgreSQL · MySQL',
    iconClass: 'fas fa-server',
  },
  {
    code: 'A4',
    tone: 'emerald',
    title: 'Applied ML & Vision',
    summary: 'PyTorch, scikit-learn, Hugging Face Transformers, ViT, and Power BI reporting.',
    stack: 'PyTorch · scikit-learn · ViT · Transformers · DAX',
    iconClass: 'fas fa-brain',
  },
];

const HIGHLIGHTS: HighlightRow[] = [
  { label: 'Role', value: 'AIML Engineer at Teceze Ltd' },
  { label: 'Degree', value: 'B.Tech AI & Data Science (2022–2026)' },
  { label: 'Focus', value: 'RAG, LLM Workflows, MCP & Python APIs' },
];

export function AboutSection() {
  const [activeCode, setActiveCode] = useState<string>('A1');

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
            <span>Read Full Biography</span>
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
              I hold a B.Tech in Artificial Intelligence and Data Science from Sri Eshwar College of
              Engineering (2022–2026) and work as an AIML Engineer at Teceze Ltd.
            </p>
            <p className="about-body">
              My work focuses on practical AI engineering in Python: building RAG assistants over
              operational manuals, wrapping REST APIs as Model Context Protocol (MCP) tools, and
              automating internal LMS registration and assessment pipelines.
            </p>
            <p className="about-body">
              Before joining Teceze Ltd, I worked on industrial data preprocessing, scikit-learn
              models, and Power BI dashboards at V3 Analytics, and built Django REST APIs at RV Tech
              Learn.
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
