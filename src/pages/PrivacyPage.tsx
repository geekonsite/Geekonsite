import { LegalPage } from '../components/LegalPage';

const en = {
  title: 'Privacy Policy',
  updated: 'December 23, 2026',
  sections: [
    {
      heading: 'Overview',
      body: 'GeekOnSite Solutions ("we", "us") respects your privacy. This policy explains what personal information we collect through this website, why we collect it, and the choices you have. It is written to comply with Quebec\u2019s Law 25 and other applicable privacy laws.',
    },
    {
      heading: 'Information We Collect',
      body: 'Contact form: when you send us a message, we collect your name, email address, and the contents of your message so we can respond.\nAnalytics: with your consent, we collect anonymous usage statistics (pages visited, approximate region, device type) to improve the site.\nCookies: a small preference cookie stores your language and cookie consent choices on your device.',
    },
    {
      heading: 'How We Use Your Information',
      body: 'We use the information you provide to respond to your inquiries, prepare quotes, and provide the services you request. We never sell your personal information to third parties. Analytics data, if consented to, is used only in aggregate to improve the website.',
    },
    {
      heading: 'Consent and Withdrawal (Law 25)',
      body: 'Analytics cookies are only activated after you press "Accept" in the consent banner. You can change your choice at any time by clearing your browser storage for this site, which makes the banner reappear. You may also withdraw consent to further communications by emailing us at any time.',
    },
    {
      heading: 'Data Retention',
      body: 'Contact form messages are kept for as long as needed to handle your request and for any follow-up, after which they are deleted. Anonymous analytics data is retained for up to 24 months.',
    },
    {
      heading: 'Your Rights',
      body: 'You may request access to the personal information we hold about you, request a correction, or ask for its deletion by writing to info@geekonsite.ca. We will respond within 30 days.',
    },
    {
      heading: 'Contact',
      body: 'For any question about this policy or the handling of your personal information, contact us at info@geekonsite.ca.',
    },
  ],
};

export const PrivacyPage = () => <LegalPage title={en.title} updated={en.updated} sections={en.sections} />;
