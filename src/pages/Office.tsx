import { useEffect } from 'react';
import { Layout } from '../shared/ui/Layout';
import { useArrival } from '../shared/ui/useArrival';
import type { Subpage } from '../shared/ui/Layout';
import {
  OfficeAutopilot,
  OfficeFlow,
  OfficeHero,
  OfficeLimits,
  OfficeSetup,
  OfficeStatusPage,
} from '../features/portfolio/OfficeCaseStudy';
import { ProblemLog } from '../features/portfolio/ProblemLog';
const subpage: Subpage = {
  label: 'Case study sections',
  links: [
    ['how', 'How it works'],
    ['problems', 'Problems'],
    ['autopilot', 'Autopilot'],
    ['limits', 'Limits'],
    ['status-page', 'Status page'],
    ['setup', 'VPS setup'],
  ],
  sections: [
    ['how', 'how'],
    ['problems', 'problems'],
    ['autopilot', 'autopilot'],
    ['limits', 'limits'],
    ['status-page', 'status-page'],
    ['setup', 'setup'],
    ['results', 'setup'],
  ],
};
export function Office() {
  // The sections render after the browser has already looked for the address's anchor.
  useEffect(() => {
    if (location.hash && window.scrollY === 0)
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);
  useArrival();
  return (
    <Layout subpage={subpage}>
      <main id="main" className="office">
        <OfficeHero />
        <OfficeFlow />
        <ProblemLog />
        <OfficeAutopilot />
        <OfficeLimits />
        <OfficeStatusPage />
        <OfficeSetup />
      </main>
    </Layout>
  );
}
