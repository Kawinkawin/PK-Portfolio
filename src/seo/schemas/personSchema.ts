import { SITE_CONFIG } from '../config/siteConfig';

/**
 * schema.org/Person — Kawin P (Kawin Prabhakaran)
 * https://schema.org/Person
 */
export function buildPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_CONFIG.baseUrl}/#person`,
    name: SITE_CONFIG.author.name,
    alternateName: [SITE_CONFIG.author.fullName, 'Kawin'],
    jobTitle: 'AI/ML Engineer',
    description:
      'Kawin P, also known as Kawin Prabhakaran, is an AI/ML Engineer specializing in Generative AI, Retrieval-Augmented Generation (RAG), Large Language Models (LLMs), Model Context Protocol (MCP), and Python backend development.',
    url: `${SITE_CONFIG.baseUrl}/`,
    image: {
      '@type': 'ImageObject',
      url: SITE_CONFIG.author.image,
      width: 400,
      height: 400,
    },
    email: SITE_CONFIG.author.email,
    telephone: SITE_CONFIG.author.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Coimbatore',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: SITE_CONFIG.author.alumniOf,
      url: 'https://www.sece.ac.in',
    },
    worksFor: {
      '@type': 'Organization',
      name: SITE_CONFIG.author.worksFor,
    },
    knowsAbout: [
      'Generative AI',
      'Large Language Models (LLMs)',
      'Retrieval-Augmented Generation (RAG)',
      'Model Context Protocol (MCP)',
      'Agentic AI',
      'Prompt Engineering',
      'Python',
      'Flask',
      'REST APIs',
      'Asyncio',
      'Machine Learning',
      'Deep Learning',
      'Natural Language Processing',
      'Computer Vision',
      'Docker',
      'AWS',
    ],
    sameAs: [
      SITE_CONFIG.socials.linkedin,
      SITE_CONFIG.socials.github,
      SITE_CONFIG.socials.discord,
    ],
  };
}

/**
 * Combined @graph schema connecting Person and WebSite entities
 * as recommended by Google for personal brand & site name recognition.
 */
export function buildIdentityGraphSchema() {
  const { '@context': _personCtx, ...personEntity } = buildPersonSchema();
  void _personCtx;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      personEntity,
      {
        '@type': 'WebSite',
        '@id': `${SITE_CONFIG.baseUrl}/#website`,
        url: `${SITE_CONFIG.baseUrl}/`,
        name: SITE_CONFIG.siteName,
        alternateName: SITE_CONFIG.author.fullName,
        description: 'Official website of Kawin P (Kawin Prabhakaran), AI/ML Engineer.',
        inLanguage: 'en-IN',
        publisher: {
          '@id': `${SITE_CONFIG.baseUrl}/#person`,
        },
      },
    ],
  };
}
