/**
 * Lightweight, dependency-free analytics bridge.
 *
 * Nothing is loaded and no request is made unless a provider is configured:
 *   PUBLIC_GA_ID                — GA4 measurement ID (e.g. G-XXXXXXX)
 *   PUBLIC_PLAUSIBLE_DOMAIN     — e.g. pixelagencia.com
 *
 * Events emitted (GA4 / dataLayer + Plausible):
 *   wa_click    { context }  — any WhatsApp link, context from data-wa-context
 *                              or the enclosing section id
 *   form_submit { form }     — Netlify contact form submission
 *   view        { view, label } — page-level view, declared by the layout
 */

type Payload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    plausible?: (event: string, options?: { props?: Payload }) => void;
    gtag?: (...args: unknown[]) => void;
    __pixelAnalytics?: { emit: (name: string, payload?: Payload) => void };
  }
}

function emit(name: string, payload: Payload = {}) {
  const clean = Object.fromEntries(
    Object.entries(payload).filter(([, value]) => value !== undefined && value !== ''),
  );

  window.dataLayer?.push({ event: name, ...clean });
  window.gtag?.('event', name, clean);
  window.plausible?.(name, { props: clean });
}

function contextFor(anchor: Element): string {
  const explicit = anchor.getAttribute('data-wa-context');
  if (explicit) return explicit;

  const section = anchor.closest('section[id], [data-section]');
  if (section) {
    return (
      section.getAttribute('data-section') ||
      section.id ||
      'section'
    );
  }

  const header = anchor.closest('header');
  if (header) return 'header';

  return 'global';
}

function trackWhatsAppClicks() {
  document.addEventListener(
    'click',
    (event) => {
      const target = event.target as Element | null;
      const anchor = target?.closest?.('a[href*="wa.me"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      emit('wa_click', { context: contextFor(anchor) });
    },
    { capture: true, passive: true },
  );
}

function trackForms() {
  document.addEventListener(
    'submit',
    (event) => {
      const form = event.target as HTMLFormElement | null;
      if (!form || form.tagName !== 'FORM') return;
      emit('form_submit', {
        form: form.getAttribute('name') ?? form.id ?? 'contact',
        context: form.getAttribute('data-wa-context') ?? 'contact',
      });
    },
    { capture: true },
  );
}

function trackDeclaredView() {
  const node = document.querySelector('[data-analytics-view]');
  if (!node) return;
  const view = node.getAttribute('data-analytics-view');
  if (!view) return;
  emit('view', { view, label: node.getAttribute('data-analytics-label') ?? '' });
}

window.__pixelAnalytics = { emit };
trackWhatsAppClicks();
trackForms();
trackDeclaredView();
