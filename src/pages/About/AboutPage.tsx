import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CONTACT_DETAILS, SOCIAL_LINKS } from '../../config/site';
import {
  SEOHead,
  StructuredData,
  SEO_CONFIG,
  SITE_CONFIG,
  buildPersonSchema,
  getCanonicalUrl,
} from '../../seo';
import { GRID_CELL_VARIANTS, SECTION_STAGGER_CONTAINER } from '../../motion/tokens';
import './AboutPage.css';

const ABOUT_PAGE_SCHEMAS = [
  buildPersonSchema(),
  {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_CONFIG.baseUrl}/about#profile`,
    url: getCanonicalUrl('/about'),
    name: 'About Kawin P',
    description: SEO_CONFIG.about.description,
    mainEntity: {
      '@id': `${SITE_CONFIG.baseUrl}/#person`,
    },
    breadcrumb: {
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
          name: 'About Kawin P',
          item: getCanonicalUrl('/about'),
        },
      ],
    },
  },
];

export function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const githubUrl = SOCIAL_LINKS.find((s) => s.id === 'github')?.href ?? SITE_CONFIG.socials.github;
  const linkedinUrl =
    SOCIAL_LINKS.find((s) => s.id === 'linkedin')?.href ?? SITE_CONFIG.socials.linkedin;

  return (
    <>
      <SEOHead {...SEO_CONFIG.about} />
      <StructuredData schemas={ABOUT_PAGE_SCHEMAS} />

      <article className="about-page" itemScope itemType="https://schema.org/Person">
        <div className="container">
          <nav className="page-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>About</span>
          </nav>

          <motion.div variants={SECTION_STAGGER_CONTAINER} initial="hidden" animate="visible">
            <motion.header className="hairline-grid about-hero-grid" variants={GRID_CELL_VARIANTS}>
              <div className="hairline-cell about-hero-main">
                <span className="section-index">Biography · Kawin Prabhakaran</span>
                <h1 className="about-page-title" itemProp="name">
                  Kawin Prabhakaran (Kawin P)
                </h1>
                <p className="about-page-subtitle" itemProp="description">
                  I am <strong itemProp="alternateName">Kawin Prabhakaran</strong> (
                  <strong>Kawin P</strong>), an{' '}
                  <strong itemProp="jobTitle">
                    AI/ML Engineer, Generative AI Developer &amp; LLM Application Developer
                  </strong>{' '}
                  at Teceze Ltd. I hold a B.Tech in Artificial Intelligence and Data Science from
                  Sri Eshwar College of Engineering, Coimbatore (2022–2026).
                </p>
              </div>
            </motion.header>

            <div className="hairline-grid about-page-grid">
              <motion.section
                className="hairline-cell about-page-card"
                variants={GRID_CELL_VARIANTS}
              >
                <span className="about-card-index">01</span>
                <h2>Background &amp; Experience</h2>
                <p>
                  I build data-driven web systems combining Machine Learning, Deep Learning, Natural
                  Language Processing (NLP), and Python backend engineering. Earlier, I worked as a
                  Data Science Intern at V3 Analytics and a Django Framework Intern at RV Tech
                  Learn.
                </p>
              </motion.section>

              <motion.section
                className="hairline-cell about-page-card"
                variants={GRID_CELL_VARIANTS}
              >
                <span className="about-card-index">02</span>
                <h2>Technical Focus</h2>
                <ul className="about-list">
                  <li>
                    <strong>AI &amp; Machine Learning:</strong> Machine Learning, Deep Learning,
                    NLP, Computer Vision, Generative AI, LLMs, RAG pipelines, PyTorch, BERT, T5,
                    LSTM, Vision Transformers (ViT)
                  </li>
                  <li>
                    <strong>Web &amp; Backend:</strong> React.js, TypeScript, Python, Flask, Django,
                    ExpressJS, Flutter, Streamlit
                  </li>
                  <li>
                    <strong>Data &amp; Cloud:</strong> MongoDB, MySQL, PostgreSQL, Docker, AWS
                    Cloud, Google Cloud, Power BI, Tableau, n8n
                  </li>
                </ul>
              </motion.section>

              <motion.section
                className="hairline-cell about-page-card"
                variants={GRID_CELL_VARIANTS}
              >
                <span className="about-card-index">03</span>
                <h2>Selected Builds</h2>
                <ul className="about-list">
                  <li>
                    <Link to="/projects/enterprise-rag-assistant">Enterprise RAG Assistant</Link> —
                    Document-grounded SOP retrieval assistant for site engineers.
                  </li>
                  <li>
                    <Link to="/projects/mcp-plane-integration">MCP-Based Plane Integration</Link> —
                    Python MCP server wrapping Plane REST APIs.
                  </li>
                  <li>
                    <Link to="/projects/arogyam-ai">Arogyam.ai</Link> — Doctor–patient consultation
                    app with Flask, RBAC, and multilingual AI support.
                  </li>
                  <li>
                    <Link to="/projects/surveillance-vit">
                      Surveillance System using Vision Transformers
                    </Link>{' '}
                    — Real-time object detection and activity monitoring using ViT.
                  </li>
                </ul>
              </motion.section>

              <motion.section
                className="hairline-cell about-page-card"
                variants={GRID_CELL_VARIANTS}
              >
                <span className="about-card-index">04</span>
                <h2>Contact &amp; Profiles</h2>
                <ul className="about-list">
                  <li>
                    <strong>Email:</strong>{' '}
                    <a href={`mailto:${CONTACT_DETAILS.email}`}>{CONTACT_DETAILS.email}</a>
                  </li>
                  <li>
                    <strong>GitHub:</strong>{' '}
                    <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                      github.com/Kawinkawin
                    </a>
                  </li>
                  <li>
                    <strong>LinkedIn:</strong>{' '}
                    <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                      linkedin.com/in/kawinprabhakaran
                    </a>
                  </li>
                  <li>
                    <strong>Discord:</strong>{' '}
                    <a href={SITE_CONFIG.socials.discord} target="_blank" rel="noopener noreferrer">
                      discord.com/users/1577279392571199539
                    </a>
                  </li>
                </ul>
              </motion.section>
            </div>
          </motion.div>

          <div className="about-page-actions">
            <Link to="/#projects" className="btn btn-primary btn-with-arrow">
              <span>Explore All Projects</span>
              <i className="fas fa-arrow-right btn-arrow" aria-hidden="true" />
            </Link>
            <Link to="/#contact" className="btn btn-secondary">
              <span>Contact Kawin Prabhakaran</span>
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
