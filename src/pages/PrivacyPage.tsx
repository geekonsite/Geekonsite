import { LegalPage } from '../components/LegalPage';

export const PrivacyPage = () => (
  <LegalPage
      pageKey="privacy"
      onUpdateDescription={(d) =>
        (document.querySelector('meta[name="description"]') as HTMLMetaElement | null)
          ?.setAttribute('content', d)
      }
    />
);
