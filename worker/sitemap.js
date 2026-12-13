import { CANONICAL_ORIGIN } from '../src/lib/canonical.ts';

const BLOG_FEED = 'https://odyssey-hagiangloop-be-lzuu.onrender.com/sitemap-blogs.xml';
const CACHE_KEY = CANONICAL_ORIGIN + '/sitemap.xml?published-v1';
const REFRESH_MS = 180_000;
const XML_TYPE = 'application/xml; charset=utf-8';

// The build owns the static routes. Render generates the blog feed directly
// from published records, including scheduled articles once they go live.
function mergeSitemaps(snapshot, feed) {
  const marker = '<!-- Dynamic published blog posts -->';
  const boundary = snapshot.indexOf(marker);
  if (boundary < 0 || !snapshot.slice(0, boundary).includes('<urlset ')) {
    throw new Error('Unexpected static sitemap format');
  }

  const body = feed.match(/<urlset\b[^>]*>([\s\S]*?)<\/urlset>\s*$/)?.[1];
  if (!body?.trim()) throw new Error('Missing or empty published feed');

  const seen = new Set();
  const entries = [];
  const prefix = CANONICAL_ORIGIN + '/blog/';
  for (const item of body.split('</url>')) {
    if (!item.trim()) continue;
    const loc = item.match(/^\s*<url>\s*<loc>([^<]+)<\/loc>/)?.[1];
    const date = item.match(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/)?.[1];
    if (!loc?.startsWith(prefix) || !/^[a-zA-Z0-9_-]+$/.test(loc.slice(prefix.length)) || !date) {
      throw new Error('Invalid blog sitemap entry');
    }
    if (seen.has(loc)) continue;
    seen.add(loc);
    entries.push('  <url><loc>' + loc + '</loc><lastmod>' + date + '</lastmod></url>');
  }
  if (!entries.length || !body.trimEnd().endsWith('</url>')) {
    throw new Error('Incomplete published feed');
  }
  return snapshot.slice(0, boundary).trimEnd() + '\n' + entries.join('\n') + '\n</urlset>\n';
}

function xmlResponse(request, xml, source) {
  return new Response(request.method === 'HEAD' ? null : xml, {
    headers: {
      'Content-Type': XML_TYPE,
      'Cache-Control': 'no-cache',
      'X-Sitemap-Source': source,
    },
  });
}

export async function serveSitemap(request, env, ctx) {
  // Keep a last-known-good copy longer than the refresh interval. Never
  // forward visitor cookies, query parameters or conditional headers.
  const cache = caches.default;
  const cached = await cache.match(CACHE_KEY).catch(() => undefined);
  const savedAt = Number(cached?.headers.get('X-Saved-At'));
  if (cached && Date.now() - savedAt < REFRESH_MS) {
    return xmlResponse(request, cached.body, 'cache');
  }

  let snapshot;
  try {
    const asset = await env.ASSETS.fetch(new Request(new URL('/sitemap.xml', request.url)));
    if (!asset.ok) throw new Error('Missing build sitemap');
    snapshot = await asset.text();
    const response = await fetch(BLOG_FEED, {
      redirect: 'manual',
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error('Blog sitemap HTTP ' + response.status);
    const xml = mergeSitemaps(snapshot, await response.text());
    const saved = new Response(xml, {
      headers: {
        'Content-Type': XML_TYPE,
        'Cache-Control': 'public, max-age=86400',
        'X-Saved-At': String(Date.now()),
      },
    });
    ctx.waitUntil(cache.put(CACHE_KEY, saved).catch(error => console.warn('Sitemap cache:', error.message)));
    return xmlResponse(request, xml, 'live');
  } catch (error) {
    console.warn('Sitemap refresh:', error.message);
    if (cached) return xmlResponse(request, cached.body, 'stale');
    if (snapshot?.includes('<urlset ') && snapshot.trimEnd().endsWith('</urlset>')) {
      return xmlResponse(request, snapshot, 'build');
    }
    return new Response(null, { status: 503, headers: { 'Retry-After': '60' } });
  }
}
