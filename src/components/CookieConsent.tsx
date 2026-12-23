import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Cookie, X } from 'lucide-react';

const CONSENT_KEY = 'cookie-consent';

export const CookieConsent: React.FC = () => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(CONSENT_KEY)) setVisible(true);
    } catch {
      // storage unavailable, don't nag
    }
  }, []);

  const save = (value: 'granted' | 'denied') => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={t('cookie.bannerTitle', 'Cookie consent')}
      className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6"
    >
      <div className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-depth p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
          <Cookie className="h-5 w-5" />
        </div>
        <p className="text-sm text-gray-600 leading-relaxed flex-1">
          {t(
            'cookie.message',
            'We use essential cookies to run this site and optional analytics cookies to improve it. You choose whether analytics are enabled.'
          )}{' '}
          <a href="/privacy" className="text-blue-600 underline hover:text-blue-700">
            {t('cookie.learnMore', 'Privacy policy')}
          </a>
        </p>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => save('denied')}
            className="flex-1 sm:flex-none px-5 py-2.5 min-h-[44px] rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors text-sm"
          >
            {t('cookie.decline', 'Decline')}
          </button>
          <button
            onClick={() => save('granted')}
            className="flex-1 sm:flex-none px-5 py-2.5 min-h-[44px] rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors text-sm"
          >
            {t('cookie.accept', 'Accept')}
          </button>
        </div>
        <button
          onClick={() => save('denied')}
          aria-label={t('cookie.dismiss', 'Dismiss')}
          className="absolute top-3 right-3 p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 sm:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
