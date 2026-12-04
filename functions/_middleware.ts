/**
 * Cloudflare Pages Middleware — Content negotiation + Edge SEO metadata injection.
 *
 * Preserves:
 *   - Accept: text/markdown content negotiation (serves pre-rendered Markdown to agents).
 *   - All normal HTML passthrough via context.next().
 *
 * Adds:
 *   - Route-specific <title>, <meta name="description">, Open Graph / Twitter tags,
 *     and <link rel="canonical"> injected into the initial HTML via HTMLRewriter,
 *     before client-side JavaScript (react-helmet-async) hydrates.
 *   - HTTP 404 + <meta name="robots" content="noindex, nofollow"> for unknown routes
 *     and unknown project slugs (no soft-404s indexed by crawlers).
 */

// Ambient types for Cloudflare Workers HTMLRewriter (provided at runtime by the edge).
declare global {
  interface Element {
    setAttribute(name: string, value: string): void;
    setInnerContent(content: string): void;
  }
  class HTMLRewriter {
    on(selectors: string, handler: { element: (element: Element) => void }): this;
    transform(body: Response): Response;
  }
}

import { SEO_CONFIG, getProjectSeoConfig } from '../src/seo/config/seoConfig';
import { PROJECTS } from '../src/features/projects/data';

const BASE_URL = 'https://kawinprabhakaran.online';

interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  noIndex?: boolean;
}

interface PagesContext {
  request: Request;
  next: () => Promise<Response>;
}

class SetAttribute {
  constructor(private readonly name: string, private readonly value: string) {}
  element(element: Element) {
    element.setAttribute(this.name, this.value);
  }
}

class SetTitle {
  constructor(private readonly text: string) {}
  element(element: Element) {
    element.setInnerContent(this.text);
  }
}

function buildRewriter(meta: RouteMeta): HTMLRewriter {
  let rewriter = new HTMLRewriter()
    .on('title', new SetTitle(meta.title))
    .on('meta[name="description"]', new SetAttribute('content', meta.description))
    .on('link[rel="canonical"]', new SetAttribute('href', meta.canonical))
    .on('meta[property="og:title"]', new SetAttribute('content', meta.ogTitle ?? meta.title))
    .on(
      'meta[property="og:description"]',
      new SetAttribute('content', meta.ogDescription ?? meta.description),
    )
    .on('meta[property="og:url"]', new SetAttribute('content', meta.canonical))
    .on('meta[name="twitter:title"]', new SetAttribute('content', meta.ogTitle ?? meta.title))
    .on(
      'meta[name="twitter:description"]',
      new SetAttribute('content', meta.ogDescription ?? meta.description),
    );

  if (meta.noIndex) {
    rewriter = rewriter.on('meta[name="robots"]', new SetAttribute('content', 'noindex, nofollow'));
  }

  return rewriter;
}

function normalizePath(pathname: string): string {
  const path = pathname.replace(/\/+$/, '') || '/';
  return path;
}

function resolveRouteMeta(pathname: string): RouteMeta | null {
  const path = normalizePath(pathname);

  if (path === '/') {
    const home = SEO_CONFIG.home;
    return {
      title: home.title,
      description: home.description,
      canonical: `${BASE_URL}/`,
      ogTitle: home.ogTitle,
      ogDescription: home.ogDescription,
      ogImage: home.ogImage,
    };
  }

  if (path === '/about') {
    const about = SEO_CONFIG.about;
    return {
      title: about.title,
      description: about.description,
      canonical: `${BASE_URL}/about`,
      ogTitle: about.ogTitle,
      ogDescription: about.ogDescription,
      ogImage: about.ogImage,
    };
  }

  if (path.startsWith('/projects/')) {
    const id = path.slice('/projects/'.length);
    const project = PROJECTS.find((item) => item.id === id);
    if (project) {
      const seo = getProjectSeoConfig(project);
      return {
        title: seo.title,
        description: seo.description,
        canonical: `${BASE_URL}/projects/${id}`,
        ogTitle: seo.ogTitle,
        ogDescription: seo.ogDescription,
        ogImage: seo.ogImage,
      };
    }
    return null;
  }

  return null;
}

function prefersMarkdown(acceptHeader: string): boolean {
  const lower = acceptHeader.toLowerCase();
  if (!lower.includes('text/markdown')) {
    return false;
  }
  if (lower.includes('text/html') && lower.indexOf('text/html') < lower.indexOf('text/markdown')) {
    return false;
  }
  return true;
}

function cloneHeaders(headers: Headers): Headers {
  const copy = new Headers(headers);
  copy.delete('content-length');
  copy.delete('content-encoding');
  copy.set('content-type', 'text/html; charset=utf-8');
  return copy;
}

async function transformHtml(response: Response, meta: RouteMeta | null): Promise<Response> {
  const rewriter =
    meta === null
      ? buildRewriter({
          noIndex: true,
          title: '404 — Page Not Found',
          description: '',
          canonical: `${BASE_URL}/404`,
        })
      : buildRewriter(meta);
  const transformed = rewriter.transform(response);
  const body = await transformed.text();
  const headers = cloneHeaders(transformed.headers);
  const status = meta === null ? 404 : response.status;
  return new Response(body, { status, headers });
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const { request } = context;
  const accept = request.headers.get('accept') || '';

  // Preserve existing markdown content-negotiation behavior unchanged.
  if (prefersMarkdown(accept)) {
    return context.next();
  }

  // Only intercept standard HTML page GET requests.
  const response = await context.next();
  const contentType = response.headers.get('content-type') ?? '';
  if (request.method !== 'GET' || !contentType.includes('text/html')) {
    return response;
  }

  const url = new URL(request.url);
  const meta = resolveRouteMeta(url.pathname);

  return transformHtml(response, meta);
}
