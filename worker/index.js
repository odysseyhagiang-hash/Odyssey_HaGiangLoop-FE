import { canonicalUrl } from '../src/lib/canonical.ts';
import { serveSitemap } from './sitemap.js';
import { articleTitle, staticTitle } from '../src/lib/seoTitles.ts';

const escapeAttribute = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

async function initialTitle(canonical, ctx) {
  const pathname = new URL(canonical).pathname;
  const match = pathname.match(/^\/blog\/([a-zA-Z0-9_-]+)$/);
  if (!match) return staticTitle(pathname);

  const slug = match[1];
  const key = canonical + '?article-title-v1';
  const cache = caches.default;
  const cached = await cache.match(key).catch(() => undefined);
  if (cached && Date.now() - Number(cached.headers.get('X-Saved-At')) < 180_000) {
    return cached.text();
  }

  try {
    const response = await fetch('https://odyssey-hagiangloop-be-lzuu.onrender.com/api/blogs/' + slug, {
      redirect: 'manual',
      signal: AbortSignal.timeout(2500),
    });
    if (response.status === 404) return undefined;
    if (!response.ok) throw new Error('Blog API HTTP ' + response.status);
    const { data } = await response.json();
    if (data?.status !== 'published' || data.slug !== slug || !data.title?.trim()) return undefined;

    const title = articleTitle(data);
    const saved = new Response(title, {
      headers: { 'Cache-Control': 'public, max-age=86400', 'X-Saved-At': String(Date.now()) },
    });
    ctx.waitUntil(cache.put(key, saved).catch(error => console.warn('Title cache:', error.message)));
    return title;
  } catch (error) {
    console.warn('Article title:', error.message);
    if (cached) return cached.text();
    return articleTitle({ title: slug.replaceAll('-', ' ') });
  }
}

export default {
  async fetch(request, env, ctx) {
    if (new URL(request.url).pathname === '/sitemap.xml' && ['GET', 'HEAD'].includes(request.method)) {
      return serveSitemap(request, env, ctx);
    }

    // HTML is rewritten per route. Never reuse the shared index.html validator.
    const headers = new Headers(request.headers);
    headers.delete('If-None-Match');
    headers.delete('If-Modified-Since');
    const response = await env.ASSETS.fetch(new Request(request, { headers }));
    if (!['GET', 'HEAD'].includes(request.method) || response.status !== 200 ||
      !response.headers.get('Content-Type')?.toLowerCase().includes('text/html')) return response;

    const canonical = canonicalUrl(request.url);
    const title = request.method === 'GET' ? await initialTitle(canonical, ctx) : undefined;
    const html = new Response(response.body, response);
    html.headers.delete('ETag');
    html.headers.delete('Last-Modified');
    html.headers.delete('Content-Length');
    html.headers.set('Cache-Control', 'no-cache');

    const rewriter = new HTMLRewriter();
    if (title) {
      const metaTitle = { element(element) { element.setAttribute('content', escapeAttribute(title)); } };
      rewriter.on('title', { element(element) { element.setInnerContent(title); } });
      rewriter.on('meta[property="og:title"]', metaTitle);
      rewriter.on('meta[name="twitter:title"]', metaTitle);
    }
    return rewriter
      .on('link[rel~="canonical"]', { element(element) { element.remove(); } })
      .on('head', { element(element) {
        element.prepend(`<link rel="canonical" href="${escapeAttribute(canonical)}">`, { html: true });
      } })
      .on('meta[property="og:url"]', { element(element) { element.setAttribute('content', canonical); } })
      .transform(html);
  },
};
