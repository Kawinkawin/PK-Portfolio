import { SITE_CONFIG } from './siteConfig';

export interface PageSEOConfig {
  title: string;
  description: string;
  keywords: string[];
  canonicalPath: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  noIndex?: boolean;
}

const BASE = SITE_CONFIG.baseUrl;

/** Per-page SEO metadata — every route must have a unique entry */
export const SEO_CONFIG = {
  home: {
    title: 'Kawin Prabhakaran | AI/ML Engineer | Generative AI, RAG & MCP',
    description:
      "Explore Kawin Prabhakaran's portfolio — an AI/ML Engineer building Generative AI applications, RAG systems, LLM integrations, MCP-based workflows, and Python backend solutions.",
    keywords: [
      'Kawin Prabhakaran',
      'Kawin P',
      'AI/ML Engineer',
      'Generative AI Developer',
      'GenAI Developer',
      'LLM Application Developer',
      'RAG Engineer',
      'Python AI Developer',
      'Agentic AI Developer',
      'Model Context Protocol',
      'MCP',
      'Teceze',
    ],
    canonicalPath: '/',
    ogTitle: 'Kawin Prabhakaran | AI/ML Engineer | Generative AI, RAG & MCP',
    ogDescription:
      "Explore Kawin Prabhakaran's portfolio — an AI/ML Engineer building Generative AI applications, RAG systems, LLM integrations, MCP-based workflows, and Python backend solutions.",
    ogImage: SITE_CONFIG.defaultOgImage,
  } satisfies PageSEOConfig,

  about: {
    title: 'About Kawin P | Kawin Prabhakaran',
    description:
      'Learn about Kawin P (Kawin Prabhakaran), an AI/ML Engineer at Teceze Ltd and B.Tech AI & DS graduate from Sri Eshwar College of Engineering.',
    keywords: [
      'About Kawin P',
      'Kawin Prabhakaran',
      'AI/ML Engineer',
      'Teceze Ltd',
      'Sri Eshwar College of Engineering',
    ],
    canonicalPath: '/about',
    ogTitle: 'About Kawin P | Kawin Prabhakaran',
    ogDescription:
      'Official biography of Kawin P (Kawin Prabhakaran) — AI/ML Engineer specializing in Generative AI, RAG, LLMs, and MCP integrations.',
    ogImage: SITE_CONFIG.defaultOgImage,
  } satisfies PageSEOConfig,

  notFound: {
    title: '404 — Page Not Found | Kawin P',
    description:
      'The requested page does not exist. Return to the official portfolio of Kawin P (Kawin Prabhakaran).',
    keywords: [],
    canonicalPath: '/404',
    noIndex: true,
  } satisfies PageSEOConfig,
} as const;

export function getProjectSeoConfig(project: {
  id: string;
  title: string;
  description: string;
  techStack: string[];
}): PageSEOConfig {
  return {
    title: `${project.title} | AI/ML Projects | Kawin P`,
    description: `${project.description} Built by Kawin P (Kawin Prabhakaran) using ${project.techStack.join(', ')}.`,
    keywords: [
      project.title,
      'Kawin Prabhakaran',
      'Kawin P',
      ...project.techStack,
      'AI Project',
      'Portfolio Project',
    ],
    canonicalPath: `/projects/${project.id}`,
    ogTitle: `${project.title} — Kawin Prabhakaran`,
    ogDescription: project.description,
    ogImage: SITE_CONFIG.defaultOgImage,
  };
}

/** Resolve the full canonical URL for a given path */
export function getCanonicalUrl(path: string = '/'): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${cleanPath}`;
}
