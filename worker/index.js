import { canonicalUrl } from '../src/lib/canonical.ts';
import { serveSitemap } from './sitemap.js';
import { articleTitle } from '../src/lib/seoTitles.ts';
import { pageSeo } from '../src/lib/pageSeo.ts';

const escapeAttribute = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

async function initialSeo(canonical, ctx) {
  const pathname = new URL(canonical).pathname;
  const listing = pathname === '/blog';
  const slug = pathname.match(/^\/blog\/([a-zA-Z0-9_-]+)$/)?.[1];
  if (!slug && !listing) return pageSeo(canonical);

  const key = canonical + '?public-page-seo-v3';
  const cache = caches.default;
  const cached = await cache.match(key).catch(() => undefined);
  if (listing && cached && Date.now() - Number(cached.headers.get('X-Saved-At')) < 180_000) {
    return cached.json();
  }

  try {
    const base = 'https://odyssey-hagiangloop-be-lzuu.onrender.com';
    const response = await fetch(base + (listing ? '/sitemap-blogs.xml' : '/api/blogs/' + slug), {
      redirect: 'manual',
      signal: AbortSignal.timeout(2500),
    });
    if (response.status === 404 && !listing) return undefined;
    if (!response.ok) throw new Error('Blog API HTTP ' + response.status);
    let seo;
    if (listing) {
      const xml = await response.text();
      const slugs = [...xml.matchAll(/<loc>https:\/\/www\.odysseyhagiangloop\.com\/blog\/([a-zA-Z0-9_-]+)<\/loc>/g)].map(m => m[1]);
      if (!slugs.length || !xml.includes('</urlset>')) throw new Error('Missing blog list');
      seo = pageSeo(canonical, undefined, [...new Set(slugs)].slice(0, 100));
    } else {
      const { data } = await response.json();
      if (data?.status === 'published' && data.slug !== slug && data.aliases?.includes(slug) &&
        /^[a-zA-Z0-9_-]+$/.test(data.slug)) return { redirectSlug: data.slug };
      if (data?.status !== 'published' || data.slug !== slug || !data.title?.trim()) return undefined;
      seo = pageSeo(canonical, { ...data, cover: data.thumbnail?.url || data.cover,
        publishedAt: data.publishedAt || data.createdAt });
    }
    if (!seo) return undefined;
    const saved = new Response(JSON.stringify(seo), {
      headers: { 'Cache-Control': 'public, max-age=86400', 'X-Saved-At': String(Date.now()) },
    });
    ctx.waitUntil(cache.put(key, saved).catch(error => console.warn('SEO cache:', error.message)));
    return seo;
  } catch (error) {
    console.warn('Page metadata:', error.message);
    if (cached) return cached.json();
    if (listing) return pageSeo(canonical);
    const label = slug.replaceAll('-', ' ');
    return { title: articleTitle({ title: label }), description: label + ' — Odyssey Ha Giang Loop' };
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
    const seo = request.method === 'GET' || new URL(canonical).pathname.startsWith('/blog/')
      ? await initialSeo(canonical, ctx) : undefined;
    if (seo?.redirectSlug) {
      const target = new URL('/blog/' + seo.redirectSlug, canonical);
      target.search = new URL(request.url).search;
      return new Response(null, { status: 301, headers: { Location: target.href, 'Cache-Control': 'no-store' } });
    }
    const title = seo?.title;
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
      const description = { element(element) { element.setAttribute('content', escapeAttribute(seo.description)); } };
      rewriter.on('meta[name="description"]', description);
      rewriter.on('meta[property="og:description"]', description);
      rewriter.on('meta[name="twitter:description"]', description);
      if (seo.json) rewriter.on('head', { element(element) {
        element.append('<script id="page-schema" type="application/ld+json">' + seo.json + '</script>', { html: true });
      } });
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
