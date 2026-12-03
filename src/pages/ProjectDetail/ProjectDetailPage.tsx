import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { PROJECTS } from '../../features/projects/data';
import { NotFoundPage } from '../NotFound/NotFoundPage';
import {
  SEOHead,
  StructuredData,
  SITE_CONFIG,
  getCanonicalUrl,
  getProjectSeoConfig,
} from '../../seo';
import { GRID_CELL_VARIANTS, SECTION_STAGGER_CONTAINER, SPRING_SNAPPY } from '../../motion/tokens';
import { ProjectSchematic } from '../../components/motion/ProjectSchematic';
import './ProjectDetailPage.css';

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const project = PROJECTS.find((item) => item.id === id);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveStepIndex(0);
  }, [id]);

  if (!project) {
    return <NotFoundPage />;
  }

  const seo = getProjectSeoConfig(project);
  const hasRealCodeUrl = project.codeUrl !== '#';
  const hasRealDemoUrl = project.demoUrl !== '#' && project.demoUrl !== project.codeUrl;

  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: project.title,
      description: project.description,
      programmingLanguage: project.techStack,
      author: {
        '@id': `${SITE_CONFIG.baseUrl}/#person`,
      },
      url: getCanonicalUrl(`/projects/${project.id}`),
      codeRepository: hasRealCodeUrl ? project.codeUrl : undefined,
      runtimePlatform: 'Web',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: getCanonicalUrl('/'),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Projects',
          item: getCanonicalUrl('/#projects'),
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: project.title,
          item: getCanonicalUrl(`/projects/${project.id}`),
        },
      ],
    },
  ];

  return (
    <>
      <SEOHead {...seo} />
      <StructuredData schemas={schemas} />

      <article className="project-detail-page">
        <div className="container">
          <nav className="page-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/#projects">Projects</Link>
            <span aria-hidden="true">/</span>
            <span>{project.title}</span>
          </nav>

          <motion.div
            className="hairline-grid project-detail-grid"
            variants={SECTION_STAGGER_CONTAINER}
            initial="hidden"
            animate="visible"
          >
            <motion.header
              className="hairline-cell project-detail-header"
              variants={GRID_CELL_VARIANTS}
            >
              <div className="detail-meta-row">
                <span className="section-index">{project.category}</span>
                <span className="detail-author">
                  By <Link to="/about">Kawin Prabhakaran</Link>
                </span>
              </div>

              <div className="detail-title-row">
                <h1 className="project-detail-title">{project.title}</h1>
                <div className="detail-schematic-badge" aria-hidden="true">
                  <ProjectSchematic projectId={project.id} active />
                </div>
              </div>

              <p className="project-detail-description">{project.description}</p>

              <div className="project-detail-tech" aria-label="Technologies used">
                {project.techStack.map((tech) => (
                  <span key={tech} className="chip-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.header>

            {project.caseStudy && (
              <>
                <motion.section
                  className="hairline-cell detail-cell detail-span-6"
                  variants={GRID_CELL_VARIANTS}
                >
                  <span className="detail-cell-index">01 / Problem</span>
                  <h2>Problem Statement</h2>
                  <p>{project.caseStudy.problem}</p>
                </motion.section>

                <motion.section
                  className="hairline-cell detail-cell detail-span-6"
                  variants={GRID_CELL_VARIANTS}
                >
                  <span className="detail-cell-index">02 / Solution</span>
                  <h2>Solution</h2>
                  <p>{project.caseStudy.solution}</p>
                </motion.section>

                <motion.section
                  className="hairline-cell detail-cell detail-span-12"
                  variants={GRID_CELL_VARIANTS}
                >
                  <div className="pipeline-title-bar">
                    <div>
                      <span className="detail-cell-index">03 / Pipeline</span>
                      <h2>Architecture Flow</h2>
                    </div>
                    <span className="pipeline-step-counter">
                      Stage 0{activeStepIndex + 1} / 0{project.caseStudy.architectureSteps.length}
                    </span>
                  </div>

                  <ol className="architecture-steps-grid">
                    {project.caseStudy.architectureSteps.map((step, idx) => {
                      const isActive = idx === activeStepIndex;
                      return (
                        <li key={step}>
                          <button
                            type="button"
                            className={`architecture-step-node${isActive ? ' active' : ''}`}
                            onClick={() => setActiveStepIndex(idx)}
                            onMouseEnter={() => setActiveStepIndex(idx)}
                            aria-pressed={isActive}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="architecture-step-active"
                                className="architecture-step-ring"
                                transition={SPRING_SNAPPY}
                                aria-hidden="true"
                              />
                            )}
                            <span className="step-num">0{idx + 1}</span>
                            <span className="step-text">{step}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </motion.section>

                <motion.section
                  className="hairline-cell detail-cell detail-span-6"
                  variants={GRID_CELL_VARIANTS}
                >
                  <span className="detail-cell-index">04 / Implementation</span>
                  <h2>Technical Implementation</h2>
                  <ul className="detail-bullet-list">
                    {project.caseStudy.implementation.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </motion.section>

                <motion.section
                  className="hairline-cell detail-cell detail-span-6"
                  variants={GRID_CELL_VARIANTS}
                >
                  <span className="detail-cell-index">05 / Constraints &amp; Next</span>
                  <h2>Challenges, Limitations &amp; Roadmap</h2>
                  <div className="detail-kv-stack">
                    <p>
                      <strong>Challenges:</strong> {project.caseStudy.challenges}
                    </p>
                    <p>
                      <strong>Limitations:</strong> {project.caseStudy.limitations}
                    </p>
                    <p>
                      <strong>Future Improvements:</strong> {project.caseStudy.futureImprovements}
                    </p>
                  </div>
                </motion.section>
              </>
            )}

            <motion.div
              className="hairline-cell project-detail-actions"
              variants={GRID_CELL_VARIANTS}
            >
              {hasRealCodeUrl && (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <i className="fab fa-github" aria-hidden="true" />
                  <span>View Source on GitHub</span>
                </a>
              )}
              {hasRealDemoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <i className="fas fa-external-link-alt" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
              <Link to="/#projects" className="btn btn-secondary">
                <i className="fas fa-arrow-left" aria-hidden="true" />
                <span>Back to All Projects</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </article>
    </>
  );
}
