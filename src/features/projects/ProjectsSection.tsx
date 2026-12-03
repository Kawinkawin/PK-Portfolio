import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROJECTS } from './data';
import type { ProjectItem } from './types';
import {
  EASE_OUT,
  LAYOUT_FLOW_SPRING,
  PROJECT_CARD_VARIANTS,
  SPRING_SNAPPY,
} from '../../motion/tokens';
import { ProjectSchematic } from '../../components/motion/ProjectSchematic';
import './ProjectsSection.css';

type FilterId = 'all' | 'rag-mcp' | 'genai' | 'ml-vision' | 'backend';

interface FilterOption {
  id: FilterId;
  label: string;
}

const FILTERS: FilterOption[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'rag-mcp', label: 'RAG & MCP' },
  { id: 'genai', label: 'Generative AI' },
  { id: 'ml-vision', label: 'ML & Vision' },
  { id: 'backend', label: 'Backend' },
];

const PROJECT_TONE_MAP: Record<
  string,
  'cobalt' | 'violet' | 'cyan' | 'emerald' | 'amber' | 'coral'
> = {
  'enterprise-rag-assistant': 'cobalt',
  'mcp-plane-integration': 'violet',
  'lms-automation-portal': 'cyan',
  'arogyam-ai': 'emerald',
  'market-mind-ai': 'amber',
  'ai-speech-therapy-game': 'coral',
  'surveillance-vit': 'emerald',
  'dream-pdf': 'coral',
  'text-summarizer': 'violet',
};

function matchesFilter(project: ProjectItem, filter: FilterId): boolean {
  if (filter === 'all') return true;
  if (filter === 'rag-mcp') {
    return project.category === 'RAG Systems' || project.category === 'MCP Integration';
  }
  if (filter === 'genai') {
    return project.category === 'Generative AI';
  }
  if (filter === 'ml-vision') {
    return project.category === 'Machine Learning' || project.category === 'Computer Vision';
  }
  return project.category === 'Backend Development';
}

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const [isActive, setIsActive] = useState(false);
  const reduceMotion = useReducedMotion();
  const hasRealCode = project.codeUrl !== '#';
  const hasRealDemo = project.demoUrl !== '#' && project.demoUrl !== project.codeUrl;
  const tone = PROJECT_TONE_MAP[project.id] ?? 'cobalt';

  return (
    <motion.article
      layout
      custom={index}
      data-tone={tone}
      variants={PROJECT_CARD_VARIANTS}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={
        reduceMotion ? undefined : { y: -3, transition: { duration: 0.22, ease: EASE_OUT } }
      }
      transition={{ layout: LAYOUT_FLOW_SPRING }}
      className="hairline-cell project-card"
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
    >
      <div className="project-tone-bar" aria-hidden="true" />

      <div className="project-card-top">
        <span className="project-index">0{index + 1}</span>
        <span className="project-category">{project.category}</span>
      </div>

      <div className="project-visual-band" aria-hidden="true">
        <ProjectSchematic projectId={project.id} active={isActive} />
        <span className="project-visual-tag">
          {project.caseStudy ? 'Architecture Case Study' : 'Engineering Build'}
        </span>
      </div>

      <div className="project-content">
        <h3 className="project-title">
          <Link to={`/projects/${project.id}`}>{project.title}</Link>
        </h3>
        <p className="project-desc">{project.description}</p>

        <div className="project-tech">
          {project.techStack.slice(0, 4).map((tech) => (
            <span key={tech} className="chip-tag">
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="chip-tag">+{project.techStack.length - 4}</span>
          )}
        </div>

        <div className="project-footer">
          <Link to={`/projects/${project.id}`} className="project-case-link">
            <span>View Case Study</span>
            <i className="fas fa-arrow-right" aria-hidden="true" />
          </Link>

          {(hasRealCode || hasRealDemo) && (
            <div className="project-external-links">
              {hasRealCode && (
                <a
                  href={project.codeUrl}
                  className="project-ext-btn"
                  aria-label={`${project.title} source on GitHub`}
                  title="Source on GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-github" aria-hidden="true" />
                </a>
              )}
              {hasRealDemo && (
                <a
                  href={project.demoUrl}
                  className="project-ext-btn"
                  aria-label={`${project.title} live demo`}
                  title="Live Demo"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fas fa-external-link-alt" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const filteredProjects = useMemo(
    () => PROJECTS.filter((project) => matchesFilter(project, activeFilter)),
    [activeFilter]
  );

  const gridColumns =
    filteredProjects.length === 1 ? '1' : filteredProjects.length === 2 ? '2' : '3';

  return (
    <section
      id="projects"
      className="section-band projects-section"
      aria-label="Kawin Prabhakaran Featured AI and Engineering Projects"
    >
      <div className="container">
        <div className="section-header-bar">
          <div className="section-heading-group">
            <span className="section-index" data-tone="violet">
              04 / Featured Projects
            </span>
            <h2 className="section-title">Featured Projects</h2>
          </div>

          <div
            className="projects-filter-bar"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {FILTERS.map((filter) => {
              const count = PROJECTS.filter((p) => matchesFilter(p, filter.id)).length;
              const isSelected = activeFilter === filter.id;
              return (
                <motion.button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`filter-tab${isSelected ? ' active' : ''}`}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      className="filter-tab-pill"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                    />
                  )}
                  <span className="filter-tab-content">
                    <span>{filter.label}</span>
                    <span className="filter-count">{count}</span>
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          transition={{ layout: LAYOUT_FLOW_SPRING }}
          className="hairline-grid projects-grid"
          data-cols={gridColumns}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
