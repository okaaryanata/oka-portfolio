import { useEffect } from 'react';
// Sections below the screen wait a few pixels lower and settle the first time you scroll to them.
// Their words can be read the whole time, and with reduced motion nothing waits.
export function useSectionArrival(selector: string) {
  useEffect(() => {
    if (
      !('IntersectionObserver' in window) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const waiting = [...document.querySelectorAll<HTMLElement>(selector)].filter(
      (section) => section.getBoundingClientRect().top > window.innerHeight,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.arrive = 'now';
          observer.unobserve(target);
        }
      },
      // A section counts as reached once its top is a little way up the screen.
      { rootMargin: '0px 0px -15% 0px' },
    );
    for (const section of waiting) {
      section.dataset.arrive = 'waiting';
      observer.observe(section);
    }
    return () => {
      observer.disconnect();
      for (const section of waiting) delete section.dataset.arrive;
    };
  }, [selector]);
}
