export const CANONICAL_ORIGIN = 'https://www.odysseyhagiangloop.com';

/** Public pages use one host and a query/fragment-free, stable route URL. */
export function canonicalUrl(input: string): string {
  const url = new URL(input, CANONICAL_ORIGIN);
  let pathname = url.pathname.replace(/\/{2,}/g, '/').replace(/\/+$/, '') || '/';
  if (pathname === '/index.html') pathname = '/';
  return CANONICAL_ORIGIN + pathname;
}
