import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EASE_OUT, SPRING_SNAPPY } from '../../motion/tokens';
import './SystemPipelineGraphic.css';

interface WorkflowStage {
  step: string;
  id: string;
  title: string;
  tone: 'cobalt' | 'violet' | 'cyan' | 'emerald';
  iconClass: string;
  description: string;
  concepts: string[];
}

const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: '01',
    id: 'understand',
    title: 'UNDERSTAND',
    tone: 'cobalt',
    iconClass: 'fas fa-compass',
    description:
      'Identify the problem, users, data, and technical requirements before selecting an appropriate solution.',
    concepts: ['Problem Definition', 'User Requirements', 'Data Understanding', 'Technical Scope'],
  },
  {
    step: '02',
    id: 'architect',
    title: 'ARCHITECT',
    tone: 'violet',
    iconClass: 'fas fa-sitemap',
    description:
      'Design suitable system architectures, retrieval pipelines, backend services, and AI integrations.',
    concepts: ['System Design', 'RAG Architecture', 'API Design', 'AI Integration'],
  },
  {
    step: '03',
    id: 'build',
    title: 'BUILD',
    tone: 'cyan',
    iconClass: 'fas fa-code',
    description:
      'Implement Python services, API integrations, LLM workflows, and MCP tools to turn designs into working applications.',
    concepts: ['Python Development', 'LLM Integration', 'REST APIs', 'MCP Tools'],
  },
  {
    step: '04',
    id: 'validate',
    title: 'VALIDATE',
    tone: 'emerald',
    iconClass: 'fas fa-check-double',
    description:
      'Evaluate retrieval relevance, response quality, error handling, and system reliability through testing and validation.',
    concepts: [
      'Retrieval Evaluation',
      'Response Validation',
      'Error Handling',
      'Reliability Testing',
    ],
  },
];

export function SystemPipelineGraphic() {
  const [activeId, setActiveId] = useState<string>('understand');
  const reduceMotion = useReducedMotion();
  const activeStage = WORKFLOW_STAGES.find((s) => s.id === activeId) ?? WORKFLOW_STAGES[0];

  return (
    <div
      className="workflow-band"
      data-tone={activeStage.tone}
      aria-label="Engineering Workflow — From Problem to Working AI Systems"
    >
      <div className="workflow-header">
        <div>
          <span className="rail-label">ENGINEERING WORKFLOW / HOW I BUILD</span>
          <h2 className="workflow-heading">From Problem to Working AI Systems.</h2>
        </div>
        <p className="workflow-lead">
          An engineering approach that combines problem understanding, thoughtful architecture,
          practical implementation, and systematic validation.
        </p>
      </div>

      <div className="workflow-track" role="tablist" aria-label="Engineering workflow stages">
        {WORKFLOW_STAGES.map((stage, idx) => {
          const isSelected = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-tone={stage.tone}
              className={`workflow-stage${isSelected ? ' active' : ''}`}
              onClick={() => setActiveId(stage.id)}
              onMouseEnter={() => setActiveId(stage.id)}
            >
              {isSelected && (
                <motion.span
                  layoutId="hero-workflow-active"
                  className="workflow-stage-indicator"
                  transition={SPRING_SNAPPY}
                  aria-hidden="true"
                />
              )}

              <div className="workflow-stage-top">
                <span className="workflow-stage-step">{stage.step}</span>
                <span className="workflow-stage-icon" aria-hidden="true">
                  <i className={stage.iconClass} />
                </span>
                {idx < WORKFLOW_STAGES.length - 1 && (
                  <span className="workflow-connector" aria-hidden="true" />
                )}
              </div>

              <span className="workflow-stage-title">{stage.title}</span>
              <p className="workflow-stage-desc">{stage.description}</p>
            </button>
          );
        })}
      </div>

      <div className="workflow-detail-bar" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            className="workflow-detail-inner"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
          >
            <span className="workflow-detail-label">
              {activeStage.step} — {activeStage.title}:
            </span>
            <div className="workflow-concepts">
              {activeStage.concepts.map((concept) => (
                <span key={concept} className="chip-tag">
                  {concept}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
