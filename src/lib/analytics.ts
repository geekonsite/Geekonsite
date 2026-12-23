const ANALYTICS_ID = import.meta.env.VITE_ANALYTICS_ID || '';

type EventProps = Record<string, string | number | boolean>;

const hasConsented = () => {
  try {
    return localStorage.getItem('cookie-consent') === 'granted';
  } catch {
    return false;
  }
};

export const analyticsEnabled = () =>
  ANALYTICS_ID !== '' && hasConsented();

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: string, props: EventProps = {}) {
  if (!analyticsEnabled()) return;
  try {
    window.gtag?.('event', name, props);
  } catch {
    // analytics must never break the UI
  }
}
