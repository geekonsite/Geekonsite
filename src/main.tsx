import { StrictMode, useEffect, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { PrivacyPage } from './pages/PrivacyPage.tsx';
import { TermsPage } from './pages/TermsPage.tsx';
import { NotFoundPage } from './components/NotFoundPage.tsx';
import { CookieConsent } from './components/CookieConsent.tsx';
import { ToastProvider } from './components/Toast.tsx';
import './index.css';
import './i18n/config.ts';

const ROUTES: Record<string, { title: string; el: ReactNode }> = {
  '/privacy': {
    title: 'Privacy Policy | GeekOnSite Solutions',
    el: <PrivacyPage />,
  },
  '/terms': {
    title: 'Terms of Service | GeekOnSite Solutions',
    el: <TermsPage />,
  },
};

const knownPaths = [...Object.keys(ROUTES), '/', '/404'];

function Root() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const isKnown = knownPaths.includes(path);
  const route = isKnown
    ? ROUTES[path] || {
        title: 'Geekonsite Solutions | Professional Computer Repair Services',
        el: <App />,
      }
    : {
        title: 'Page Not Found | GeekOnSite Solutions',
        el: <NotFoundPage />,
      };

  useEffect(() => {
    document.title = route.title;
  }, [route.title]);

  return (
    <ToastProvider>
      {route.el}
      {isKnown && <CookieConsent />}
    </ToastProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>
);
