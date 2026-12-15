import { useEffect } from 'react';
import { Layout } from '../shared/ui/Layout';
import type { Subpage } from '../shared/ui/Layout';
import {
  OfficeFlow,
  OfficeHero,
  OfficeLimits,
  OfficeSetup,
  OfficeStatusPage,
} from '../features/portfolio/OfficeCaseStudy';
const subpage: Subpage = {
  label: 'Case study sections',
  links: [
    ['how', 'How it works'],
    ['limits', 'Limits'],
    ['status-page', 'Status page'],
    ['setup', 'VPS setup'],
  ],
  sections: [
    ['how', 'how'],
    ['limits', 'limits'],
    ['status-page', 'status-page'],
    ['setup', 'setup'],
    ['still-wrong', 'setup'],
    ['results', 'setup'],
  ],
};
export function Office() {
  // The sections render after the browser has already looked for the address's anchor.
  useEffect(() => {
    if (location.hash && window.scrollY === 0)
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);
  return (
    <Layout subpage={subpage}>
      <main id="main" className="office">
        <OfficeHero />
        <OfficeFlow />
        <OfficeLimits />
        <OfficeStatusPage />
        <OfficeSetup />
      </main>
    </Layout>
  );
}
