import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
export type SectionTabs = readonly (readonly [section: string, tab: string])[];
// Which header tab covers each home section, in page order.
export const homeSections: SectionTabs = [
  ['work', 'work'],
  ['deployment-case-study', 'work'],
  ['experience', 'experience'],
  ['projects', 'projects'],
  ['skills', 'skills'],
  ['certifications', 'skills'],
  ['contact', 'contact'],
];
export function useSectionTab(
  header: RefObject<HTMLElement | null>,
  sections: SectionTabs = homeSections,
) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const update = () => {
      const height = header.current?.offsetHeight || 73;
      document.documentElement.style.setProperty('--header-height', height + 'px');
      let next = '';
      for (const [id, tab] of sections) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= height + 140) next = tab;
      }
      // A short last section never reaches the top, so the end of the page selects it.
      const atEnd =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const [lastSection, lastTab] = sections[sections.length - 1] || [];
      if (atEnd && lastSection && document.getElementById(lastSection)) next = lastTab;
      setActive(next);
    };
    const observer = new ResizeObserver(update);
    if (header.current) observer.observe(header.current);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [header, sections]);
  return active;
}
