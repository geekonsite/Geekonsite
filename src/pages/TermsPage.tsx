import { LegalPage } from '../components/LegalPage';

export const TermsPage = () => (
  <LegalPage
      pageKey="terms"
      onUpdateDescription={(d) =>
        (document.querySelector('meta[name="description"]') as HTMLMetaElement | null)
          ?.setAttribute('content', d)
      }
    />
);
