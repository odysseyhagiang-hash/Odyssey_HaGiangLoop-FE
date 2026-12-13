import { canonicalUrl } from '../src/lib/canonical.ts';
import { serveSitemap } from './sitemap.js';

const escapeAttribute = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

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
    const html = new Response(response.body, response);
    html.headers.delete('ETag');
    html.headers.delete('Last-Modified');
    html.headers.delete('Content-Length');
    html.headers.set('Cache-Control', 'no-cache');

    return new HTMLRewriter()
      .on('link[rel~="canonical"]', { element(element) { element.remove(); } })
      .on('head', { element(element) {
        element.prepend(`<link rel="canonical" href="${escapeAttribute(canonical)}">`, { html: true });
      } })
      .on('meta[property="og:url"]', { element(element) { element.setAttribute('content', canonical); } })
      .transform(html);
  },
};
