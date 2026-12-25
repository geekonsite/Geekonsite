import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  pageKey: 'privacy' | 'terms';
  onUpdateDescription: (description: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({
  pageKey,
  onUpdateDescription,
}) => {
  const { t } = useTranslation();
  const title = t(`${pageKey}.title`);
  const updated = t(`${pageKey}.updated`);
  const description = t(`${pageKey}.description`);
  const sections = t(`${pageKey}.sections`, {
    returnObjects: true,
  }) as Array<{ heading: string; body: string }>;

  React.useEffect(() => {
    onUpdateDescription(description);
  }, [description, onUpdateDescription]);

  return (
    <main className="min-h-screen bg-white pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('legal.backHome')}
        </a>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{title}</h1>
        <p className="text-sm text-gray-500 mb-10">
          {t('legal.lastUpdated')}: {updated}
        </p>
        <div className="space-y-8">
          {sections.map((section, i) => (
            <section key={i}>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">{section.heading}</h2>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
};
