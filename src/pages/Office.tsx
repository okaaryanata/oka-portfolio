import { useEffect } from 'react';
import { Layout } from '../shared/ui/Layout';
import { useSectionArrival } from '../shared/ui/useSectionArrival';
import type { Subpage } from '../shared/ui/Layout';
import {
  OfficeAutopilot,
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
    ['autopilot', 'Autopilot'],
    ['limits', 'Limits'],
    ['status-page', 'Status page'],
    ['setup', 'VPS setup'],
  ],
  sections: [
    ['how', 'how'],
    ['autopilot', 'autopilot'],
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
  useSectionArrival('main > section');
  return (
    <Layout subpage={subpage}>
      <main id="main" className="office">
        <OfficeHero />
        <OfficeFlow />
        <OfficeAutopilot />
        <OfficeLimits />
        <OfficeStatusPage />
        <OfficeSetup />
      </main>
    </Layout>
  );
}
