import { useEffect, useMemo } from 'react';
import { pageSeo } from '../lib/pageSeo';
import type { BlogPost } from '../lib/types';
import { brand } from '../lib/data';
import { canonicalUrl } from '../lib/canonical';
import { staticTitle } from '../lib/seoTitles';
import { trackPageView } from '../lib/analytics';

export interface SeoConfig {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  disableSuffix?: boolean;
  canonical?: string;
  ready?: boolean;
  article?: BlogPost;
  blogItems?: BlogPost[];
}

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  const links = Array.from(document.head.querySelectorAll<HTMLLinkElement>('link[rel~="canonical"]'));
  let el = links.shift();
  links.forEach(duplicate => duplicate.remove());
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/** Applies document title, description and Open Graph / Twitter metadata for a route. */
export function useSeo({ title, description: fallback, article, blogItems, image, type = 'website', disableSuffix, canonical, ready = true }: SeoConfig): void {
  const canonicalHref = canonicalUrl(canonical || window.location.href);
  const metadata = useMemo(() => pageSeo(canonicalHref, article, blogItems?.map(item => item.slug)),
    [canonicalHref, article, blogItems]);
  const description = metadata?.description || fallback;
  const json = metadata?.json;

  // Changing the list of published posts must not generate a second page view.
  useEffect(() => {
    let script = document.head.querySelector<HTMLScriptElement>('script#page-schema');
    if (!json) {
      if (title) script?.remove();
      return;
    }
    if (!script) {
      script = document.createElement('script');
      script.id = 'page-schema';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = json;
    return () => script?.remove();
  }, [json, title]);

  useEffect(() => {
    if (!title) return;
    const fullTitle = staticTitle(new URL(canonicalHref).pathname)
      ?? (disableSuffix ? title : `${title} · ${brand.name}`);
    document.title = fullTitle;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', brand.name);
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    if (image) {
      upsertMeta('meta[property="og:image"]', 'property', 'og:image', image);
      upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image);
    }

    if (canonicalHref) {
      upsertCanonical(canonicalHref);
      upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalHref);
    }
    if (ready) trackPageView(fullTitle);
  }, [title, description, image, type, disableSuffix, canonicalHref, ready]);
}
