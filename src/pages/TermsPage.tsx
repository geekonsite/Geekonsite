import { LegalPage } from '../components/LegalPage';

const en = {
  title: 'Terms of Service',
  updated: 'December 23, 2026',
  sections: [
    {
      heading: 'Acceptance of Terms',
      body: 'By using this website or engaging GeekOnSite Solutions for services, you agree to these terms. If you do not agree, please do not use the site or our services.',
    },
    {
      heading: 'Services',
      body: 'GeekOnSite Solutions provides computer repair, maintenance, IT support, data recovery, and digital literacy training in the Greater Montreal area. All work begins with a diagnostic and a clear, upfront quote. No work is performed without your approval of the quoted price.',
    },
    {
      heading: 'Quotes and Payment',
      body: 'Quotes are valid for 14 days unless otherwise stated. Payment is due upon completion of work unless a monthly maintenance plan or other arrangement is in place. Prices are in Canadian dollars and applicable taxes are added at checkout.',
    },
    {
      heading: 'Warranty',
      body: 'Repairs carry a 90-day warranty covering the specific issue that was repaired. The warranty does not cover new issues, damage from misuse, or parts outside our supply. If a repaired issue recurs within 90 days, we will fix it at no additional charge.',
    },
    {
      heading: 'Data Responsibility',
      body: 'While we take every precaution with your data, you are responsible for backing up your files before handing over a device whenever possible. We are not liable for data loss on devices where backup was possible but not performed, unless gross negligence on our part is established.',
    },
    {
      heading: 'Limitation of Liability',
      body: 'To the maximum extent permitted by law, our total liability for any claim arising from our services is limited to the amount you paid for the service giving rise to the claim. We are not liable for indirect or consequential damages.',
    },
    {
      heading: 'Website Content',
      body: 'Content on this website is provided for general information. Testimonials reflect individual experiences; results may vary. All text, graphics, and branding on this site belong to GeekOnSite Solutions and may not be reproduced without permission.',
    },
    {
      heading: 'Contact',
      body: 'Questions about these terms can be sent to info@geekonsite.ca.',
    },
  ],
};

export const TermsPage = () => <LegalPage title={en.title} updated={en.updated} sections={en.sections} />;
