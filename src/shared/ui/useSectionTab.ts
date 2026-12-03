import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
// Which header tab covers each home section, in page order.
const sections = [
  ['work', 'work'],
  ['deployment-case-study', 'work'],
  ['experience', 'experience'],
  ['projects', 'projects'],
  ['skills', 'skills'],
  ['certifications', 'skills'],
  ['contact', 'contact'],
] as const;
export function useSectionTab(header: RefObject<HTMLElement | null>) {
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
      if (atEnd && document.getElementById('contact')) next = 'contact';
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
  }, [header]);
  return active;
}
