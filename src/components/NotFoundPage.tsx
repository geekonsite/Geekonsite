import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, SearchX } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

export const NotFoundPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 text-blue-600 mb-6">
          <SearchX className="h-10 w-10" />
        </div>
        <p className="text-blue-600 font-semibold mb-2">404</p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          {t('notFound.title', 'Page Not Found')}
        </h1>
        <p className="text-gray-600 mb-8">
          {t(
            'notFound.description',
            "The page you're looking for doesn't exist or has been moved."
          )}
        </p>
        <MagneticButton
          href="/"
          className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:bg-blue-700 transition-colors"
        >
          <span className="inline-flex items-center gap-2">
            <ArrowLeft className="h-5 w-5" />
            {t('notFound.backHome', 'Back to Homepage')}
          </span>
        </MagneticButton>
      </div>
    </main>
  );
};
