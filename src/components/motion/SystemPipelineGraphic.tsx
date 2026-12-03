import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EASE_OUT, SPRING_SNAPPY } from '../../motion/tokens';
import './SystemPipelineGraphic.css';

interface PipelineNode {
  id: string;
  step: string;
  label: string;
  tone: 'cobalt' | 'violet' | 'emerald';
  detail: string;
  cx: number;
}

const PIPELINE_NODES: PipelineNode[] = [
  {
    id: 'ingest',
    step: '01',
    label: 'Ingest',
    tone: 'cobalt',
    detail: 'SOP chunking, embeddings, and indexed vector retrieval.',
    cx: 38,
  },
  {
    id: 'orchestrate',
    step: '02',
    label: 'MCP / LLM',
    tone: 'violet',
    detail: 'Typed Python MCP tools + Asyncio REST orchestration.',
    cx: 150,
  },
  {
    id: 'validate',
    step: '03',
    label: 'Validate',
    tone: 'emerald',
    detail: 'Context grounding, scope checks, and citation fallback.',
    cx: 262,
  },
];

export function SystemPipelineGraphic() {
  const [activeId, setActiveId] = useState<string>('orchestrate');
  const shouldReduceMotion = useReducedMotion();
  const activeIndex = PIPELINE_NODES.findIndex((n) => n.id === activeId);
  const activeNode = PIPELINE_NODES[activeIndex] ?? PIPELINE_NODES[1];

  return (
    <div
      className="pipeline-graphic"
      data-tone={activeNode.tone}
      aria-label="Interactive AI Architecture Pipeline"
    >
      <div className="pipeline-header">
        <span className="rail-label">Architecture Trace</span>
        <span className="pipeline-step-badge">{activeNode.step} / 03</span>
      </div>

      <svg
        viewBox="0 0 300 62"
        className="pipeline-svg"
        role="img"
        aria-label="Three-stage RAG and MCP pipeline diagram"
      >
        <defs>
          <linearGradient id="pipelineSpectrum" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--tone-cobalt)" />
            <stop offset="50%" stopColor="var(--tone-violet)" />
            <stop offset="100%" stopColor="var(--tone-emerald)" />
          </linearGradient>
        </defs>

        <line x1="38" y1="24" x2="262" y2="24" className="pipeline-track-bg" />

        <motion.line
          x1="38"
          y1="24"
          x2="262"
          y2="24"
          stroke="url(#pipelineSpectrum)"
          className="pipeline-track-active"
          initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
          animate={{ pathLength: activeIndex === 0 ? 0.15 : activeIndex === 1 ? 0.55 : 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: EASE_OUT }}
        />

        {!shouldReduceMotion && (
          <motion.circle
            r="3.5"
            cy="24"
            className="pipeline-signal-dot"
            initial={{ cx: 38, opacity: 0.95 }}
            animate={{ cx: [38, activeNode.cx] }}
            transition={{
              duration: 0.45,
              ease: EASE_OUT,
            }}
            key={activeNode.id}
          />
        )}

        {PIPELINE_NODES.map((node, idx) => {
          const isActive = node.id === activeId;
          const isReached = idx <= activeIndex;
          return (
            <g
              key={node.id}
              data-tone={node.tone}
              className="pipeline-node-group"
              onClick={() => setActiveId(node.id)}
              onMouseEnter={() => setActiveId(node.id)}
            >
              <circle
                cx={node.cx}
                cy="24"
                r={isActive ? 11 : 8}
                className={`pipeline-node-outer${isReached ? ' reached' : ''}${isActive ? ' active' : ''}`}
              />
              <circle
                cx={node.cx}
                cy="24"
                r={isActive ? 4 : 3}
                className={`pipeline-node-core${isActive ? ' active' : ''}`}
              />
              <text
                x={node.cx}
                y="50"
                textAnchor="middle"
                className={`pipeline-node-label${isActive ? ' active' : ''}`}
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="pipeline-controls" role="tablist" aria-label="Pipeline stages">
        {PIPELINE_NODES.map((node) => {
          const isActive = node.id === activeId;
          return (
            <button
              key={node.id}
              type="button"
              role="tab"
              data-tone={node.tone}
              aria-selected={isActive}
              className={`pipeline-stage-btn${isActive ? ' active' : ''}`}
              onClick={() => setActiveId(node.id)}
            >
              {isActive && (
                <motion.span
                  layoutId="hero-pipeline-pill"
                  className="pipeline-stage-pill"
                  transition={SPRING_SNAPPY}
                />
              )}
              <span className="pipeline-stage-text">{node.label}</span>
            </button>
          );
        })}
      </div>

      <div className="pipeline-readout">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.p
            key={activeNode.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.14, ease: EASE_OUT }}
            className="pipeline-detail-text"
          >
            {activeNode.detail}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
