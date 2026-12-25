const ANALYTICS_ID = import.meta.env.VITE_ANALYTICS_ID || '';

type EventProps = Record<string, string | number | boolean>;

const hasConsented = () => {
  try {
    return localStorage.getItem('cookie-consent') === 'granted';
  } catch {
    return false;
  }
};

export const analyticsEnabled = () => ANALYTICS_ID !== '' && hasConsented();

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

let loaded = false;

export function loadAnalytics() {
  if (loaded || ANALYTICS_ID === '' || !hasConsented()) return;
  loaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args: unknown[]) => {
    window.dataLayer!.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', ANALYTICS_ID, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ANALYTICS_ID)}`;
  document.head.appendChild(script);
}

export function trackEvent(name: string, props: EventProps = {}) {
  if (!analyticsEnabled()) return;
  try {
    window.gtag?.('event', name, props);
  } catch {
    // analytics must never break the UI
  }
}
