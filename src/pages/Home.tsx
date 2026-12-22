import { useEffect } from 'react';
import { Layout } from '../shared/ui/Layout';
import { useSectionArrival } from '../shared/ui/useSectionArrival';
import { CaseStudy, Experience, Hero, Training } from '../features/portfolio/ProfileContent';
import { MoreProjects, SelectedWork } from '../features/portfolio/ProjectGallery';
import { Contact } from '../features/portfolio/Contact';
export function Home() {
  // The sections render after the browser has already looked for the address's anchor.
  useEffect(() => {
    if (location.hash && window.scrollY === 0)
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);
  useSectionArrival('main > section');
  return (
    <Layout>
      <main id="main">
        <Hero />
        <SelectedWork />
        <CaseStudy />
        <Experience />
        <MoreProjects />
        <Training />
        <Contact />
      </main>
    </Layout>
  );
}
