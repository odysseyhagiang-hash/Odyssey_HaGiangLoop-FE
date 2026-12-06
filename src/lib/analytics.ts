import { canonicalUrl } from './canonical';

export const MEASUREMENT_ID = 'G-JWP5H93XWE';
type AnalyticsWindow = Window & { gtag?: (...args: unknown[]) => void };
let lastPage = '';
const confirmedLeads = new Set<string>();

function publicPage(): boolean {
  return !/^\/(admin|login)(\/|$)/.test(window.location.pathname);
}

function send(name: string, parameters: Record<string, string>): void {
  if (!publicPage()) return;
  try {
    (window as AnalyticsWindow).gtag?.('event', name, {
      send_to: MEASUREMENT_ID,
      page_location: canonicalUrl(window.location.href),
      ...parameters,
    });
  } catch { /* Measurement must never prevent navigation or a confirmed enquiry. */ }
}

export function trackPageView(title: string): void {
  if (!publicPage()) { lastPage = ''; return; }
  const page = canonicalUrl(window.location.href);
  if (page === lastPage) return;
  let referrer = lastPage;
  if (!referrer && document.referrer) {
    try { const url = new URL(document.referrer); referrer = url.origin + url.pathname; } catch { /* Ignore invalid referrer. */ }
  }
  lastPage = page;
  try {
    (window as AnalyticsWindow).gtag?.('set', { page_location: page, page_title: title, page_referrer: referrer });
  } catch { /* Keep measurement optional. */ }
  send('page_view', { page_title: title, page_referrer: referrer });
}

/** Called only after the contacts API confirms success. Never accepts form values. */
export function trackConfirmedLead(requestId: string): void {
  if (!requestId || confirmedLeads.has(requestId)) return;
  confirmedLeads.add(requestId);
  send('generate_lead', { form_id: 'tour_enquiry', lead_type: 'enquiry' });
}

/** One document listener handles existing and dynamically rendered WhatsApp links. */
export function installWhatsAppTracking(): () => void {
  const handler = (event: MouseEvent) => {
    const target = event.target;
    const link = target instanceof Element ? target.closest<HTMLAnchorElement>('a[href]') : null;
    if (!link) return;
    try {
      const url = new URL(link.href);
      if (url.hostname === 'wa.me' || url.hostname === 'api.whatsapp.com' || url.hostname === 'web.whatsapp.com') {
        // Do not send link URL/text: WhatsApp queries can contain personal messages.
        send('whatsapp_click', { contact_method: 'whatsapp' });
      }
    } catch { /* Ignore non-URL links. */ }
  };
  document.addEventListener('click', handler, { capture: true });
  return () => document.removeEventListener('click', handler, { capture: true });
}
